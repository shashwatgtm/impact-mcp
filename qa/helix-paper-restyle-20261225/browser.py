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


async def inspect(browser, public, widget, row, capture, verify):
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
        return digest(dom)
    finally:
        await context.close()


async def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base", type=Path)
    parser.add_argument("head", type=Path)
    parser.add_argument("--capture", type=Path, help="Optional directory for fresh screenshots")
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
                                           row, args.capture if i else None, bool(i))
                    assert actual == row[expected], (row["name"], expected, actual)
                assert row["dom_before"] == row["dom_after"]
                print(row["name"], "matched", flush=True)

        await asyncio.gather(*(check(row) for row in EXPECTED))
        await browser.close()
        print(len(EXPECTED), "browser comparisons passed")


if __name__ == "__main__":
    asyncio.run(main())
