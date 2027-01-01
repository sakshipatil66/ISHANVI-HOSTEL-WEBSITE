# Phase 15 — Interactive Elements Test Report

**Status:** PASS (zero real enquiries sent during testing)

| Interaction | Test Performed | Observed Result | Status |
| :--- | :--- | :--- | :---: |
| Opening Logo Intro | Click `Skip intro and enter website` | Dismissed cleanly to Home | PASS |
| Desktop Navbar | Click `Rooms`, `Contact Us`, `back()`, `forward()` | Correct SPA route & history sync | PASS |
| Hero Auto-Advance | Measure Slide 2 → Slide 3 interval | `5047 ms` (`SLIDE_DURATION_MS = 5000`) | PASS |
| Hero Ken Burns | Compare active layer CSS transform (`t=300ms` vs `t=1700ms`) | Smooth matrix drift confirmed | PASS |
| Hero Keyboard Nav | Focus `Next Slide` arrow, press `Enter` | Advanced cleanly to Slide 2 | PASS |
| Hero Reduced Motion | `reducedMotion: 'reduce'` over `5600 ms` | Stayed paused on Slide 0 | PASS |
| Gallery Lightbox | Open photo, press `ArrowRight`, press `Escape` | Advanced (`2 of 3` / Wardrobe), detached cleanly | PASS |
| Enquiry Modal | Open via CTA, verify `aria-modal="true"`, press `Escape` | Opened with accessible dialog role, detached cleanly | PASS |
| Contact Form Empty Submit | Submit with empty fields | Inline validation messages triggered | PASS |
| Contact Form Valid Submit | Fill test data & click `Prepare Enquiry Details` | Showed honest local-browser preparation notice (`fakeSuccessClaim: false`) | PASS |
| Phone / Email / WhatsApp Links | Inspect hrefs on `/` | `tel:+917420941414` (×8), `mailto:enquiry@ishanvihostel.com` (×1), `wa.me` (×2) | PASS |
| Footer Navigation | Click footer `Rooms` link | Routed cleanly to `/rooms` | PASS |
| Dead `#` Links | Scan all anchors on `/` | `0` dead `#` links | PASS |
