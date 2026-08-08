# ClearView Eyewear — Landing Page

A responsive single-page e-commerce landing page for a glasses & accessories
business, built with React, Tailwind CSS, Vite, and lucide-react icons.

## Folder structure

```
glasses-landing/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── README.md
└── src/
    ├── main.jsx              # React entry point
    ├── App.jsx                # Assembles all sections
    ├── index.css              # Tailwind directives + global styles
    ├── data/
    │   └── products.js        # Product catalogue (edit here to add products)
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── About.jsx
        ├── Products.jsx
        ├── ProductCard.jsx
        ├── WhyChooseUs.jsx
        ├── Testimonials.jsx
        ├── OrderForm.jsx
        └── Footer.jsx
```

## Before you launch

1. Open `src/components/ProductCard.jsx` and `src/components/Footer.jsx` and
   replace `2348000000000` with your real WhatsApp business number
   (country code, no `+`, no leading `0` on the local number).
2. Swap the placeholder images in `src/data/products.js` for real product
   photos once you have them (any hosted image URL works).
3. Update the email address and social links in `src/components/Footer.jsx`.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local address it prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

This outputs a static site to the `dist/` folder, ready to deploy anywhere
that serves static files (Vercel, Netlify, GitHub Pages, etc.).
