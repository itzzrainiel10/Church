# Grace Community Church — Static Website

A modern, mobile-friendly church website built as static HTML/CSS/JS. Uses Tailwind CSS via CDN (no build step required).

## Preview locally

- With Python installed:

```bash
python3 -m http.server 8080 -d /workspace/church-website
```

Then open http://localhost:8080 in your browser.

If your environment provides a web preview, open it on port 8080.

## Structure

- `index.html`: Home
- `about.html`: About, mission, beliefs
- `sermons.html`: Recent sermons
- `events.html`: Upcoming events
- `ministries.html`: Ministries overview
- `give.html`: Ways to give
- `contact.html`: Contact + Plan a visit
- `assets/js/main.js`: Small JS for mobile menu, active nav, form handling
- `assets/css/styles.css`: Minimal custom CSS (Tailwind used via CDN)

## Customize content

- Update church name, address, service times in each page header/sections.
- Replace placeholder images (Unsplash) with your own images.
- Sermons: swap sample titles, dates, and audio/video links.
- Events: update dates, descriptions, and links.
- Giving: connect your real giving provider (e.g., Tithe.ly, PayPal, Pushpay).
- Contact form: By default it shows a local success message. To make it send emails without a backend, connect a form service (e.g., Formspree) and set the form `action`.

## Notes

- No build tools needed. Tailwind is loaded via CDN for simplicity.
- For production, consider self-hosting assets and adding analytics/SEO as needed.