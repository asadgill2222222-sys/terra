# Terra Beauty Center

Static website for a women-only beauty center in Al Hamidiya 1, Ajman.

## Pages

- `about.html`
- `contact.html`
- `faq.html`
- `index.html`
- `inspiration.html`
- `process.html`
- `products.html`
- `services/hair-masks.html`
- `services/hair-wash-oil-treatments.html`
- `services/makeup.html`
- `services/nail-extensions-add-ons.html`
- `services/nails.html`
- `services/scalp-care-face-massage.html`
- `services.html`

The sitemap includes these 14 pages. Vercel serves `404.html` for missing pages.

## Deployment

Import the repository into Vercel with the **Other** preset. Use the repository root, leave install and build commands empty, and set the output directory to `.`.

The site origin is https://terra-beauty-center-ajman.vercel.app/. To switch domains, run this command before deploying again.

```sh
node scripts/set-site-url.mjs https://real-domain
```

This updates the HTML metadata, sitemap, crawler instructions and documented origin. Repeating the command with the same origin leaves the files unchanged.

## Mobile performance

Images use responsive WebP candidates with `srcset`, `sizes` and explicit width and height. Each photo hero has a matching high-priority preload. Below the hero, images load lazily and decode asynchronously. The display and body fonts are self-hosted WOFF2 files, preloaded with anonymous CORS and served with `font-display: swap`. Each page uses one stylesheet and a deferred script. Use new filenames for replacement images or fonts because these assets have immutable cache headers.

## Publication details

The WhatsApp number **050 103 6367** awaits owner confirmation. The displayed Google rating of **4.7** was read live from Google Maps on 10 Dec 2026 and appears without a review count. Photos labelled **Style inspiration** are visual references and do not depict the client’s work.
