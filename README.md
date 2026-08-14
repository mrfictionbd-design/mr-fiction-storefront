# Mr. Fiction — Storefront

Mr. Fiction — a static capsule-wardrobe storefront preview (Capsule-style), built with pure HTML/CSS/JS.

## Features
- 🛍️ Product catalog with category filters (Tops / Outerwear / Accessories)
- 🛒 Fully working cart drawer with quantity controls, persisted via `localStorage`
- 📱 Responsive layout (mobile menu, adaptive grids)
- ✉️ Newsletter signup (front-end demo)
- 🎨 Editorial minimal design — Cormorant Garamond + Inter, warm neutral palette
- 🖼️ CC/public-domain imagery only

## Structure
```
index.html      # single-page storefront
css/style.css   # all styles
js/main.js      # catalog data, cart, UI logic
```

## Run locally
No build step. Serve statically:
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000

## Notes
This is a static preview — no real payments or orders are processed.
