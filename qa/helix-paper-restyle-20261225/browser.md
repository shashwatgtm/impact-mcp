# Browser review

Chromium 154.0.8037.57 ran locally at 375 × 812 and 1440 × 960 CSS pixels with device scale 1 and reduced motion. Requests came from the checked out files with the site content security policy or the exact HTML served by the MCP resource handler. External traffic and analytics were blocked. Both local fonts loaded on all views. Full page captures show the content after declining cookies. The [375](consent-375.png) and [1440](consent-1440.png) first visit captures include the cookie choice.

## DOM and screenshots

Each row compares the browser DOM against commit `638568d910a5c23cca834f2a02bffd90e539872a` at both widths. Counts include all body text nodes, even whitespace and collapsed disclosures, except script, style and template content. Targets include anchors, areas, form actions and the canonical URL. Landmarks include headers, navigation, main, sections, articles, asides, footers and named regions. Heading levels and order, form labels, placeholders and visible text were also compared. The [DOM fingerprints](browser-dom.json) include these checks, the initial widget state and an additional comparison with disclosures or the full response expanded. The comparison uses the text nodes before CSS case transforms.

Widgets use real server responses to the existing test inputs in `tests/hardening-20261224/examples.mjs`. The chain view is also the widget registered by the current profile. Full Audit uses `ui://helix/impact-full-audit/v2.html`. Three additional widgets are included for the wave profile. The repository has no Claude profile.

| Page or widget | Text nodes | Targets | Landmarks | Headings | Differences | 375 px | 1440 px |
| --- | ---: | ---: | ---: | ---: | ---: | --- | --- |
| `/` | 362 | 80 | 19 | 20 | 0 | [View](home-375.png) | [View](home-1440.png) |
| `/404.html` | 152 | 59 | 11 | 2 | 0 | [View](404-375.png) | [View](404-1440.png) |
| `/connect/` | 451 | 77 | 25 | 24 | 0 | [View](connect-375.png) | [View](connect-1440.png) |
| `/docs/` | 791 | 69 | 25 | 24 | 0 | [View](docs-375.png) | [View](docs-1440.png) |
| `/faq/` | 278 | 72 | 15 | 12 | 0 | [View](faq-375.png) | [View](faq-1440.png) |
| `/privacy/` | 254 | 60 | 12 | 12 | 0 | [View](privacy-375.png) | [View](privacy-1440.png) |
| `/terms/` | 220 | 59 | 11 | 16 | 0 | [View](terms-375.png) | [View](terms-1440.png) |
| `/tools/build-segment-message/` | 102 | 29 | 15 | 13 | 0 | [View](build-segment-message-375.png) | [View](build-segment-message-1440.png) |
| `/tools/impact-anchor-market/` | 792 | 88 | 30 | 44 | 0 | [View](impact-anchor-market-375.png) | [View](impact-anchor-market-1440.png) |
| `/tools/impact-craft-message/` | 692 | 92 | 30 | 42 | 0 | [View](impact-craft-message-375.png) | [View](impact-craft-message-1440.png) |
| `/tools/impact-full-audit/` | 846 | 88 | 29 | 47 | 0 | [View](impact-full-audit-375.png) | [View](impact-full-audit-1440.png) |
| `/tools/impact-get-framework/` | 904 | 86 | 29 | 47 | 0 | [View](impact-get-framework-375.png) | [View](impact-get-framework-1440.png) |
| `/tools/impact-identify-champions/` | 757 | 87 | 29 | 39 | 0 | [View](impact-identify-champions-375.png) | [View](impact-identify-champions-1440.png) |
| `/tools/impact-map-alternatives/` | 682 | 89 | 30 | 38 | 0 | [View](impact-map-alternatives-375.png) | [View](impact-map-alternatives-1440.png) |
| `/tools/impact-pinpoint-value/` | 700 | 87 | 29 | 46 | 0 | [View](impact-pinpoint-value-375.png) | [View](impact-pinpoint-value-1440.png) |
| `/tools/impact-translate-execution/` | 742 | 89 | 30 | 45 | 0 | [View](impact-translate-execution-375.png) | [View](impact-translate-execution-1440.png) |
| `ui://helix-wave3-b4a62b462ade/impact_anchor_market.html` | 304 | 0 | 22 | 39 | 0 | [View](widget-impact-anchor-market-375.png) | [View](widget-impact-anchor-market-1440.png) |
| `ui://helix/results/chains/v1.html · map` | 48 | 1 | 12 | 10 | 0 | [View](widget-impact-build-segment-message-375.png) | [View](widget-impact-build-segment-message-1440.png) |
| `ui://helix/results/chains/v1.html · message` | 93 | 1 | 13 | 11 | 0 | [View](widget-impact-build-segment-message-message-375.png) | [View](widget-impact-build-segment-message-message-1440.png) |
| `ui://helix/results/chains/v1.html · unproved` | 73 | 1 | 13 | 11 | 0 | [View](widget-impact-build-segment-message-unproved-375.png) | [View](widget-impact-build-segment-message-unproved-1440.png) |
| `ui://helix/results/chains/v1.html · unproved map` | 51 | 1 | 12 | 10 | 0 | [View](widget-impact-build-segment-message-unproved-map-375.png) | [View](widget-impact-build-segment-message-unproved-map-1440.png) |
| `ui://helix/impact-full-audit/v2.html` | 220 | 0 | 8 | 30 | 0 | [View](widget-impact-full-audit-375.png) | [View](widget-impact-full-audit-1440.png) |
| `ui://helix/impact-full-audit/v2.html · unavailable` | 12 | 0 | 4 | 1 | 0 | [View](widget-impact-full-audit-unavailable-375.png) | [View](widget-impact-full-audit-unavailable-1440.png) |
| `ui://helix-wave3-b4a62b462ade/impact_identify_champions.html` | 284 | 0 | 19 | 32 | 0 | [View](widget-impact-identify-champions-375.png) | [View](widget-impact-identify-champions-1440.png) |
| `ui://helix-wave3-b4a62b462ade/impact_map_alternatives.html` | 189 | 0 | 18 | 29 | 0 | [View](widget-impact-map-alternatives-375.png) | [View](widget-impact-map-alternatives-1440.png) |

## Components and contrast

The captures include the header, footer, buttons and cards where present. Every page and widget fit the viewport horizontally, including expanded responses. The header uses cream and the footer uses sand. Widget headers retain their original content and controls. The primary buttons have cream text on oxblood with corners of 8 or 10 px. Secondary actions use underlined oxblood. Cards have a cream surface, a thin warm line, a soft shadow and corners of 12 to 16 px.

Computed foreground and background colours were compared using the WCAG relative luminance formula. This includes visible HTML text and controls, placeholders, solid surfaces, opaque hero gradient stops and the primary action hover state. The comparison covers the default view and expanded content. It excludes decorative dots, photographs, graphics and native browser chrome.

| Text | Surface | Contrast | Uses |
| --- | --- | ---: | --- |
| `#1D1416` | `#D8E8EE` | 14.35∶1 | body, heading |
| `#1D1416` | `#F2C6BF` | 11.69∶1 | body, heading |
| `#1D1416` | `#F3EADF` | 15.16∶1 | body, heading, link |
| `#1D1416` | `#F3F0EB` | 15.87∶1 | body, heading |
| `#1D1416` | `#F8E1DA` | 14.41∶1 | body, heading |
| `#1D1416` | `#FBF7F1` | 16.91∶1 | body, heading |
| `#1D1416` | `#FFFDF9` | 17.76∶1 | body, heading, link |
| `#4D0D18` | `#F6E1DD` | 12.07∶1 | body |
| `#5A4B4E` | `#D8E8EE` | 6.54∶1 | body |
| `#5A4B4E` | `#F2C6BF` | 5.33∶1 | body |
| `#5A4B4E` | `#F3EADF` | 6.92∶1 | body |
| `#5A4B4E` | `#F3F0EB` | 7.24∶1 | body |
| `#5A4B4E` | `#F8E1DA` | 6.57∶1 | body |
| `#5A4B4E` | `#FBF7F1` | 7.71∶1 | body |
| `#5A4B4E` | `#FFFDF9` | 8.10∶1 | body |
| `#641220` | `#D8E8EE` | 10.12∶1 | body, link |
| `#641220` | `#F2C6BF` | 8.25∶1 | body, link |
| `#641220` | `#F3EADF` | 10.70∶1 | body, button, link |
| `#641220` | `#F3F0EB` | 11.20∶1 | body, link |
| `#641220` | `#F8E1DA` | 10.17∶1 | body, link |
| `#641220` | `#FBF7F1` | 11.93∶1 | body, link |
| `#641220` | `#FFFDF9` | 12.53∶1 | body, button, heading, link |
| `#FBF7F1` | `#1D1416` | 16.91∶1 | body, link |
| `#FFFDF9` | `#4D0D18` | 14.91∶1 | button, button hover |
| `#FFFDF9` | `#641220` | 12.53∶1 | button, link |

The DOM fingerprints are SHA256 digests of ordered JSON values from each browser run. The initial and expanded checks are part of the same digest as the main comparison.

## Repeat the comparison

Use the baseline and candidate worktrees with their matching committed `dist` files and locked Node packages. With Chromium and Python Playwright available in the environment, run this from the candidate root, substituting the baseline checkout path.

```sh
python qa/helix-paper-restyle-20261225/browser.py ../baseline .
```

The [runner](browser.py) reads [widget fixtures](browser-fixtures.mjs) from each local server and applies the same [DOM inspection](inspect-dom.js) at both widths. It checks both snapshots against the recorded digests, verifies font loading and hover colours, and fails for text contrast below 4.5 or horizontal overflow. Add `--capture PATH` to save new PNG files in a separate directory. The replay uses isolated Node processes to exercise the extra wave registrations as in the repository renderer tests. The listed wave addresses above are from the separate wave build.
