# McAllen Family Urgent Care — website

Static site. No build step, no server, no database. Four pages (Home, About,
Services, Contact) sharing one stylesheet and a small set of scripts.

## What's in here

```
index.html      Home — 3D pulse hero, parallax strip, services preview
about.html      Story, walk-in process, provider cards
services.html   Full services grid
contact.html    Address, hours, click-to-call, map
css/style.css   All styling and design tokens
js/main.js      Mobile nav, scroll reveals, tilt cards, parallax — used on every page
js/hero-pulse.js   The 3D pulse/EKG scene — homepage only
```

Three.js and the Google Fonts are loaded from public CDNs in the HTML
`<head>`/footer — nothing to install, nothing to build.

## Deploy it (free, ~5 minutes)

1. Go to dash.cloudflare.com → Workers & Pages → Create → Pages → **Upload assets**.
2. Drag this whole folder in. Cloudflare gives you a live `*.pages.dev` URL immediately.
3. Buy a domain anywhere (Cloudflare's own registrar is sold at-cost, ~$10-12/yr
   for a `.com`) and connect it under the project's **Custom domains** tab.
4. Done. SSL is automatic. Commercial use is explicitly allowed on Cloudflare
   Pages' free tier.

## Making changes later

There's no admin login — that was the trade-off for $0/month hosting. When
you want something changed, describe it to Claude, get back the updated
file(s), and re-drag the folder into the same Cloudflare Pages project
(Deployments → Create deployment → Upload assets). It overwrites the live
site in seconds.

## Before this goes live — placeholder content to replace

Everything below was invented to make the site demoable. None of it is a
real fact about the clinic:

- **Phone number**: (956) 555-0142, appears in the nav, hero, every CTA
  banner, and the footer/contact page. One find-and-replace across all four
  HTML files.
- **Address**: 123 Main Street, McAllen, TX 78501 (footer + contact page).
- **Map**: contact.html currently just centers on "McAllen, TX" — once you
  give me the real address I'll point the embed at the exact location.
- **Hours**: Mon–Fri 8am–8pm, Sat–Sun 9am–5pm — confirm actual hours.
- **Email**: info@mcallenfamilyurgentcare.com — that domain isn't
  registered; either register it or swap in a real inbox.
- **Providers**: Raul Garcia PA-C, Cesar Garcia PA-C, Sergio Diaz FP, with
  generic one-line bios. Confirm they're comfortable being named publicly
  and replace the bios with real ones.
- **Services list**: drafted from typical urgent-care offerings, not
  pulled from an actual service menu — review for accuracy.
- **"English and Spanish" / bilingual staff claim** (About page): confirm
  this is accurate before it goes live.

None of this is hard to fix — it's all plain text in the HTML — but a real
clinic publishing a wrong phone number or made-up provider bio is the kind
of mistake worth catching before launch, not after.
