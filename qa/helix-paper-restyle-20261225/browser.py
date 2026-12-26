"""Compare prepared worktrees without network requests or writes to either build."""

import argparse
import asyncio
import hashlib
import json
import shutil
import subprocess
from pathlib import Path
from urllib.parse import unquote, urlsplit

from playwright.async_api import async_playwright

QA = Path(__file__).resolve().parent
ORIGIN = "https://impact.gtmhelix.com"
INSPECT = (QA / "inspect-dom.js").read_text()
EXPECTED = json.loads((QA / "browser-dom.json").read_text())


def digest(dom):
    raw = json.dumps(dom, ensure_ascii=False, separators=(",", ":")).encode()
    return hashlib.sha256(raw).hexdigest()


def load(root):
    public = root / "public"
    pages = {"/" + p.relative_to(public).as_posix().removesuffix("index.html"): None
             for p in public.rglob("*.html")}
    raw = subprocess.check_output(["node", QA / "browser-fixtures.mjs"], cwd=root)
    pages.update({"/widget/" + k: v for k, v in json.loads(raw).items()})
    assert set(pages) == {row["source"] for row in EXPECTED}
    return pages


def check_f1(dom, widget, path, width):
    """Check the approved additions separately, then compare the original DOM digest."""
    links = ["All tools", "Guides", "Connect"]
    if widget:
        brand = "Helix GTM Consulting"
        labels = [*links, "Work with Shashwat"]
        targets = [ORIGIN + "/#tools", "https://gtmhelix.com/guides/", ORIGIN + "/connect/",
                   "https://gtmhelix.com/lets-get-started/"]
        assert dom["links"][:4] == [["a", url, "_blank", "noopener noreferrer"] for url in targets]
        del dom["links"][:4]
        assert dom["fields"].pop(0) == [brand, None, None, None, None, None]
        nav = "h" + brand + " " + " ".join(labels)
        assert dom["sections"].pop(1) == ["nav", "", brand, None, nav]
        header = dom["sections"][0]
        assert header[4].startswith(nav + " ")
        header[4] = brand + header[4].removeprefix(nav + " ")
        text = ["\n  ", "h", brand] + [t for label in labels for t in ("\n  ", label)] + ["\n"]
        assert dom["text"][:len(text)] == text
        dom["text"][:len(text)] = [brand]
        assert dom["painted"][:6] == ["h", brand, *labels]
        dom["painted"][:6] = [brand]
    elif path == "/tools/build-segment-message/":
        footer = dom["sections"][-1]
        assert footer[0] == "footer" and footer[4].startswith("hBuilt by ")
        footer[4] = footer[4][1:]
        for key in ["text", "painted"]:
            pos = next(i for i, t in enumerate(dom[key]) if t.startswith("Built by Shashwat"))
            assert dom[key].pop(pos - 1) == "h"
        if width == 375:
            pos = dom["painted"].index("All tools")
            assert dom["painted"][pos:pos+3] == links
            del dom["painted"][pos:pos+3]


async def check_m3(page, path, widget, baseline):
    """Probe the actual gradient and both pseudo elements, including CSS overrides."""
    hero = page.locator("header h1" if widget else ".hx-hero, .hero").first
    gradient, before, after = await hero.evaluate("""el => {
        const layer = side => {
            const style = getComputedStyle(el, side);
            return [style.backgroundImage, style.opacity];
        };
        return [getComputedStyle(el).backgroundImage, layer('::before'), layer('::after')];
    }""")
    stops = (["242, 198, 191", "248, 225, 218", "243, 240, 235", "216, 232, 238"] if baseline else
             ["234, 223, 214", "243, 234, 223", "251, 247, 241", "255, 253, 249"])
    assert gradient.startswith("linear-gradient(165deg, ") and all(f"rgb({c})" in gradient for c in stops), (path, gradient)
    if baseline:
        assert "rgba(176, 52, 44, 0.42)" in before[0] and "rgba(60, 38, 34, 0.22)" in after[0], (path, before, after)
    else:
        assert "rgb(100, 18, 32)" in before[0] and before[1] == "0.42", (path, before)
        assert "rgb(29, 20, 22)" in after[0] and after[1] == "0.22", (path, after)
    if path in ["/", "/faq/"]:
        labels = page.locator(".chip" if path == "/" else ".hx-card-kicker")
        fills = await labels.evaluate_all("els => els.map(el => getComputedStyle(el).backgroundColor)")
        assert ("rgb(246, 225, 221)" if baseline else "rgb(243, 234, 223)") in fills, (path, fills)
        if not baseline:
            assert "rgb(246, 225, 221)" not in fills


async def inspect(browser, public, widget, row, capture, verify, f1_base=False):
    width = row["width"]
    path = row["source"]
    csp = next(line.split(": ", 1)[1] for line in (public / "_headers").read_text().splitlines()
               if "Content-Security-Policy:" in line)
    context = await browser.new_context(
        viewport={"width": width, "height": 812 if width == 375 else 960},
        reduced_motion="reduce", device_scale_factor=1, service_workers="block", locale="en-GB",
    )

    async def serve(route):
        url = urlsplit(route.request.url)
        if url.hostname != urlsplit(ORIGIN).hostname or url.path.startswith("/assets/ga/"):
            return await route.abort()
        if widget and url.path == path:
            return await route.fulfill(body=widget["html"], content_type="text/html; charset=utf-8")
        file = (public / unquote(url.path).lstrip("/")).resolve()
        if file.is_dir():
            file /= "index.html"
        if not file.is_relative_to(public) or not file.is_file():
            return await route.fulfill(status=404, body="")
        headers = {"Content-Security-Policy": csp} if file.suffix == ".html" else {}
        return await route.fulfill(path=file, headers=headers)

    await context.route("**/*", serve)
    page = await context.new_page()
    try:
        await page.goto(ORIGIN + path)
        if widget:
            initial = await page.evaluate(INSPECT)
            await page.evaluate("""globals => {
              window.openai = globals;
              window.dispatchEvent(new CustomEvent('openai:set_globals', {detail:{globals}}));
            }""", widget["globals"])
        await page.evaluate("""async () => {
          await document.fonts.ready;
          await Promise.all([...document.images].map(img => {
            img.loading = 'eager';
            return img.decode().catch(() => {});
          }));
          await new Promise(requestAnimationFrame);
        }""")
        if verify or f1_base:
            await check_m3(page, path, widget, f1_base)
        current = await page.evaluate(INSPECT)
        dom = current["dom"]
        if widget:
            dom["initial"] = initial["dom"]
        consent = page.locator("#hx-consent .hx-d")
        if await consent.count():
            if capture and path == "/":
                await page.screenshot(path=capture / f"consent-{width}.png", animations="disabled")
            await consent.click()
            await page.mouse.move(0, 0)
        if capture:
            await page.screenshot(path=capture / row["screenshot"], full_page=True, animations="disabled")
        if verify:
            marks = await page.locator(".hx9-mark").evaluate_all("""els => els.map(e => {
                const s = getComputedStyle(e);
                return [s.width, s.height, s.borderRadius, s.backgroundColor, s.color, s.fontFamily,
                        s.fontStyle, s.fontWeight, s.fontSize, s.paddingBottom];
            })""")
            size = "34px" if width == 375 else "40px"
            assert marks == [[size, size, "9px", "rgb(193, 18, 31)", "rgb(255, 255, 255)",
                              'Georgia, "DejaVu Serif", serif', "italic", "700",
                              "26px" if width == 375 else "30px", "3px"]] * (1 if widget else 2), (path, marks)
            assert {f.strip('"') for f, _ in current["loaded"]} == {"Fraunces", "Instrument Sans"}
            button = page.locator("body > header .hx9-cta,body > header a.button,#full-toggle,#copy").first
            await button.hover()
            await button.evaluate("e => Promise.all(e.getAnimations().map(a => a.finished))")
            assert await button.evaluate("""e => getComputedStyle(e).color === 'rgb(255, 253, 249)' &&
              getComputedStyle(e).backgroundColor === 'rgb(77, 13, 24)'"""), row["name"]
            await page.mouse.move(0, 0)
        if widget and await page.locator("#full-toggle").count():
            await page.locator("#full-toggle").click()
        else:
            await page.evaluate("() => document.querySelectorAll('details').forEach(e => e.open = true)")
        expanded = await page.evaluate(INSPECT)
        dom["expanded"] = expanded["dom"]
        if verify:
            for state in (current, expanded):
                assert state["page"]["width"] == width, row["name"]
                assert not state["issues"], (row["name"], state["issues"])
        if verify or f1_base:
            for view in [dom, dom["expanded"]] + ([dom["initial"]] if widget else []):
                check_f1(view, widget, path, width)
        return digest(dom)
    finally:
        await context.close()


async def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base", type=Path)
    parser.add_argument("head", type=Path)
    parser.add_argument("--capture", type=Path, help="Optional directory for fresh screenshots")
    parser.add_argument("--f1-base", action="store_true", help="Compare the M3 palette against dc74ca29")
    args = parser.parse_args()
    roots = [args.base.resolve(), args.head.resolve()]
    cases = [load(root) for root in roots]
    if args.capture:
        args.capture.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(executable_path=shutil.which("chromium"), headless=True)
        semaphore = asyncio.Semaphore(3)

        async def check(row):
            async with semaphore:
                for i, expected in enumerate(("dom_before", "dom_after")):
                    actual = await inspect(browser, roots[i] / "public", cases[i][row["source"]],
                                           row, args.capture if i else None, bool(i), args.f1_base and not i)
                    assert actual == row[expected], (row["name"], expected, actual)
                assert row["dom_before"] == row["dom_after"]
                print(row["name"], "matched", flush=True)

        await asyncio.gather(*(check(row) for row in EXPECTED))
        await browser.close()
        print(len(EXPECTED), "browser comparisons passed")


if __name__ == "__main__":
    asyncio.run(main())
