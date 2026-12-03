# CommodityEdge – React (Vite) static website

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs static files to /dist
```
Deploy the `dist` folder to Netlify, Vercel, GitHub Pages or any static host.

## Customise
- All text, prices, plans, FAQ and contact details: `src/data.js`
- Colours and fonts: CSS variables at the top of `src/styles.css`
- Sections and layout: `src/App.jsx`

Replace placeholder name, SEBI details and contact info with your own. The contact form is a demo; connect it to a backend or Formspree/EmailJS.
