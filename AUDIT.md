# PsychPlus website audit (live site, captured Dec 1, 2026)

Source: psychplus.com (WordPress + Kadence, PHP 8.4, Cloudflare). Homepage HTML was **773 KB**. TTFB over curl was fast (~81 ms start-transfer) because of CDN cache, but page weight and client work are the real problems.

## What feels clunky

- **Navigation:** Six mega-menus with dozens of links (conditions, every patient service, every business vertical). Hard to scan, heavy on mobile, and the primary “book” action competes with Login, phone, and Expand controls.
- **Layout:** Tight blocks, repeated modules (benefits, insurance logos, app promo, blog teasers, “join our team”) are pasted onto almost every inner page. Lots of Kadence wrappers and duplicate sections.
- **Page weight:** Homepage is a 773 KB HTML document with **151 `<style>` tags**, **84 inline styles**, and **56 scripts** (jQuery twice, Slick, Font Awesome 4, iubenda, accessibility overlay, etc.). That is far more JS than a marketing site needs.
- **SEO gaps:** Many location+condition URLs are thin or stuffed with Wikipedia-like city copy, typo’d slugs (`borderline-personality-diorder`), and messy JSON-LD (broken IDs, mixed-up service URLs). Organization schema exists but is noisy. Some important URLs are Disallowed in robots.txt with malformed `/psychplus.com/...` paths.
- **Accessibility:** An overlay (increase text, grayscale, contrast) is not a substitute for semantic structure. Focus states and heading order are inconsistent; some icons lack alt text; contrast of gold-on-white UI is risky in places.
- **Mobile:** Sticky dark header + huge menus + carousels feel dense. Same-day booking CTA is not consistently dominant.
- **Conversion:** “Book Now” appears more than once with mixed destinations (schedule page vs portal). Contact and referral forms, and newsletter signup, are buried. Insurance messaging is strong but visually noisy. The schedule page itself is almost empty in the CMS and depends on an embedded portal.

## What this redesign changes

See the parent report. This file is the audit snapshot only. The live site was not modified.
