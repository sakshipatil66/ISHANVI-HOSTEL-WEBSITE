# Phase 16 — Owner Review Checklist

Before approving production deployment to `https://ishanvihostel.com/`, please confirm each item below:

## Business & Contact Accuracy
- [ ] Phone number **`+91 74209 41414`** rings the active admissions desk.
- [ ] WhatsApp number **`917420941414`** opens the intended hostel business chat.
- [ ] Email **`enquiry@ishanvihostel.com`** is active and monitored.
- [ ] Visiting hours **`Monday–Sunday, 09:00–20:00`** are current.
- [ ] **Postal code confirmation (spotted during live Maps check):** The website displays **`Ambegaon Bk, Pune - 411066`**, while Google Maps' embedded pin for ISMS Sankalp shows **`Maharashtra 411041`**. Confirm which postal code should appear on the website and JSON-LD structured data.
- [ ] Note on Contact/Enquiry forms: Forms prepare enquiry details **locally in the browser** and direct visitors to WhatsApp/email/phone (no server-side database or automated email endpoint). Confirm this workflow meets expectations.

## Content, Visuals & Legal Transparency
- [ ] Approve the 4-slide hero (`SLIDE_DURATION_MS = 5000`), transparent provenance labels on supplied room photos/collage/motion films, and mobile hero framing.
- [ ] Confirm all 6 verbatim testimonials (`Riya S.`, `Aakiv K.`, `Neha P.`, `Suresh Patil`, `Rohan Deshmukh`, `Sunita Kulkarni`) remain approved for publication.
- [ ] Confirm zero food/meals references and correct room categories (`Single`, `Double / Sharing`, `Premium`).
- [ ] Approve the new branded **404 Page Not Found** view (`docs/phase16/not_found_404_1440.png`).

## Deployment & Domain Authorization
- [ ] Confirm hosting provider (Cloudflare Pages, Netlify, Vercel, or Cloud Run) and connect `ishanvihostel.com` + `www.ishanvihostel.com` DNS with HTTPS.
- [ ] Confirm canonical redirect (`http://` → `https://` and `www.` → apex `https://ishanvihostel.com/`).
- [ ] Grant explicit owner approval to deploy to production and verify live URLs.
