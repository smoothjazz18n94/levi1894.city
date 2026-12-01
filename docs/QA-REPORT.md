# Final QA report (Chromium-based; see "Not testable here")

## Fixed during QA
| Issue | Fix |
|---|---|
| Colour contrast below WCAG AA: small labels on the orange contact section, brass text on the Rexford page, dimmed contact headings | Lightened/darkened the affected tokens; removed opacity dimming |
| Scrollable code blocks not keyboard-reachable | `tabindex="0"`, region role and label |
| Tap targets under 24px (footer links, "← Index") | Larger hit areas |
| Focus could escape the Index overlay onto header controls behind it | Background made inert while open; trap uses true DOM order |
| Header unreadable over dark/orange sections (dark text on muddy gradient, content bleeding through) | Header now adapts its colours to the section beneath it and holds solid behind its text |
| Safari < 16.2 / < 18 gaps | Fallbacks for `color-mix()`, prefixed `backdrop-filter`, `overflow:clip`, `svh` |

## Results after fixes
- **Devices emulated (touch, DPR, UA):** iPhone SE, iPhone 13, Pixel 7, Galaxy S9+, iPad Mini, iPad (gen 7), iPad Pro 11 landscape, desktop 1440×900. 8 pages each: **0 console errors, 0 failed requests, 0 horizontal overflow, all images and 3 fonts load.**
- **Width sweep:** 17 widths from 320 to 2560 (incl. breakpoint edges 899/900, 959/960, 1099/1100) × 8 pages = 136 combinations: **0 overflow or clipped headings/CTAs.**
- **Accessibility (axe-core, WCAG 2.0/2.1 A+AA + best practices):** **0 violations** on all 8 pages, mobile and desktop.
- **Keyboard:** logical tab order; visible focus ring on every stop; focused elements stay visible and clear of the fixed header; skip link works; Index overlay opens/closes with Enter/Esc, traps focus (0 escapes in 60 presses), returns focus to its button; "Next case study" activates by keyboard; scrollable regions focusable.
- **Reduced motion (`prefers-reduced-motion`):** no running animations, hero text and reveals visible immediately, progress bar and smooth scroll disabled, overlay still works. With motion on, the intro animation completes.
- **No-JavaScript:** all content renders and is readable.
- **Build checks (`scripts/check.mjs`):** titles, descriptions, canonicals, OG image, one h1, landmarks, alt text and image dimensions, no broken internal links, no third-party requests, no placeholder text, held project absent from pages and sitemap, CNAME unchanged.
- **External links:** all 7 GitHub repositories resolve (checked with git). Source repos are at the same commits analysed.

## Not testable here: please verify on your side
1. **Real iPhone and Android hardware.** Emulation covers viewport, touch and pixel ratio, not real rendering, notches, address-bar resize or performance.
2. **Real Safari (macOS and iOS) and Firefox.** Only Chromium was available. Risk areas I mitigated but could not observe: View Transitions (progressive), scroll-driven hero drift (guarded by `@supports`), `inert`, `color-mix()` fallbacks.
3. **Live external URLs:** vaultgreenbank.vercel.app, the two github.io project pages, offthegridescape.site and LinkedIn could not be requested from the sandbox. Run `node scripts/check-external.mjs` on your machine (LinkedIn may answer 999; open it once by hand).
4. **Screen readers** (VoiceOver/TalkBack/NVDA). axe passing is not a substitute.
5. **Real-world performance (Lighthouse/WebPageTest)** after deployment.
