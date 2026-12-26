# M3 palette recheck

The reference is `dc74ca29`. Only the colours listed in M3 of review `42999b10` changed. The nine colours used here are also on the approved list of thirteen. The official mark, fonts, 8% ink shadows, gradient angle, stop positions, dot sizes and masks are unchanged.

| Surface | Before | After |
| --- | --- | --- |
| Page and widget gradient | `#F2C6BF`, `#F8E1DA`, `#F3F0EB`, `#D8E8EE` | `#EADFD6`, `#F3EADF`, `#FBF7F1`, `#FFFDF9` |
| First dot layer | `rgba(176,52,44,.42)` | Oxblood `#641220` at 42% opacity |
| Second dot layer | `rgba(60,38,34,.22)` | Ink `#1D1416` at 22% opacity |
| Home chips, FAQ labels and shared rose colour | `#F6E1DD` | Sand `#F3EADF` |

Muted text on the darkest gradient stop rose from 5.33∶1 to 6.28∶1. Dark oxblood text on the changed labels rose from 12.07∶1 to 12.73∶1. Ratios use the opaque background stops without individual decorative dots.

All 50 paired Chromium checks passed, including the four views with the affected labels. They compared computed colours, DOM fingerprints, heading order, controls and destinations. Six additional checks compared the assistant in dark device mode on home, Connect and Full Audit. Both widths passed the role selection and Escape controls. The public HTML changed only in CSS cache keys. Resource HTML changed only in the stylesheet and its policy digest.

## Reproduce

Use built copies of the reference and this branch. Run the following from this branch with the reference at `../impact-m3-base`. The optional capture directory receives the 50 primary images and two consent views. The assistant captures use the optional panel on the home page.

```sh
node --test tests/helix-paper.test.mjs
python3 qa/helix-paper-restyle-20261225/browser.py ../impact-m3-base . --f1-base --capture /tmp/impact-m3-captures
```

## Screenshots

| Surface | Mobile | Desktop |
| --- | --- | --- |
| 404 | [375 px](404-375.png) | [1440 px](404-1440.png) |
| Assistant | [375 px](assistant-375.png) | [1440 px](assistant-1440.png) |
| Build segment message | [375 px](build-segment-message-375.png) | [1440 px](build-segment-message-1440.png) |
| Connect | [375 px](connect-375.png) | [1440 px](connect-1440.png) |
| Consent | [375 px](consent-375.png) | [1440 px](consent-1440.png) |
| Docs | [375 px](docs-375.png) | [1440 px](docs-1440.png) |
| FAQ | [375 px](faq-375.png) | [1440 px](faq-1440.png) |
| Home | [375 px](home-375.png) | [1440 px](home-1440.png) |
| IMPACT anchor market | [375 px](impact-anchor-market-375.png) | [1440 px](impact-anchor-market-1440.png) |
| IMPACT craft message | [375 px](impact-craft-message-375.png) | [1440 px](impact-craft-message-1440.png) |
| IMPACT full audit | [375 px](impact-full-audit-375.png) | [1440 px](impact-full-audit-1440.png) |
| IMPACT get framework | [375 px](impact-get-framework-375.png) | [1440 px](impact-get-framework-1440.png) |
| IMPACT identify champions | [375 px](impact-identify-champions-375.png) | [1440 px](impact-identify-champions-1440.png) |
| IMPACT map alternatives | [375 px](impact-map-alternatives-375.png) | [1440 px](impact-map-alternatives-1440.png) |
| IMPACT pinpoint value | [375 px](impact-pinpoint-value-375.png) | [1440 px](impact-pinpoint-value-1440.png) |
| IMPACT translate execution | [375 px](impact-translate-execution-375.png) | [1440 px](impact-translate-execution-1440.png) |
| Privacy | [375 px](privacy-375.png) | [1440 px](privacy-1440.png) |
| Terms | [375 px](terms-375.png) | [1440 px](terms-1440.png) |
| Widget IMPACT anchor market | [375 px](widget-impact-anchor-market-375.png) | [1440 px](widget-impact-anchor-market-1440.png) |
| Widget segment map | [375 px](widget-impact-build-segment-message-375.png) | [1440 px](widget-impact-build-segment-message-1440.png) |
| Widget segment message | [375 px](widget-impact-build-segment-message-message-375.png) | [1440 px](widget-impact-build-segment-message-message-1440.png) |
| Widget segment message without proof | [375 px](widget-impact-build-segment-message-unproved-375.png) | [1440 px](widget-impact-build-segment-message-unproved-1440.png) |
| Widget segment map without proof | [375 px](widget-impact-build-segment-message-unproved-map-375.png) | [1440 px](widget-impact-build-segment-message-unproved-map-1440.png) |
| Widget IMPACT full audit | [375 px](widget-impact-full-audit-375.png) | [1440 px](widget-impact-full-audit-1440.png) |
| Widget IMPACT full audit unavailable | [375 px](widget-impact-full-audit-unavailable-375.png) | [1440 px](widget-impact-full-audit-unavailable-1440.png) |
| Widget IMPACT identify champions | [375 px](widget-impact-identify-champions-375.png) | [1440 px](widget-impact-identify-champions-1440.png) |
| Widget IMPACT map alternatives | [375 px](widget-impact-map-alternatives-375.png) | [1440 px](widget-impact-map-alternatives-1440.png) |

## Regression checks

The default, committed and wave builds each matched the reference on 3,515 stdio calls. Each set included 3,286 fixture requests, 38 validation and request cases, 83 historical sector inputs and 108 fresh probes across the nine tools. All 10,545 pairs matched, including 48 protocol rejections. The 141 HTTP pairs matched as well. Both listings were byte identical, including metadata. The two payload modes and both domain settings also matched in each profile.

The full suite passed 8,961 of 8,977 checks, skipped 15 and had one inherited failure. The private run20, run21 and run22 pools were unavailable for `scripts/test-in-field.mjs`. All 1,247 focused checks passed with the built reference. Both npm audits reported zero vulnerabilities.
