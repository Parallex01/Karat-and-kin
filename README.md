# Karat & Kin
Luxury jewellery boutique starter with React, Vite and an Express API. Product browsing, category filters, detail pages, local-storage cart/wishlist, checkout, contact/newsletter endpoints, and a stylist recommendation fallback are included.

## Run locally
Requires Node.js 18+.

```sh
npm install
npm run dev
```
Frontend: http://localhost:5173 · API: http://localhost:4000/api/health

The development API uses in-memory storage for contact submissions, subscribers, and orders; records reset when the server restarts. Products are sample data. For persistence, connect a database in `server/index.js`. Configure `VITE_API_URL` in `.env` and update the client to use it if changing the API host. No secret keys are required. Stylist recommendations are clearly rule-based fallback suggestions; set up a private server-side LLM integration before using live AI.

## Build
`npm run build` creates `dist/`. `npm run server` starts only the API. Customer routes include `/`, `/collections`, `/new-arrivals`, `/best-sellers`, `/about`, `/contact`, `/wishlist`, `/cart`, `/checkout`, and `/product/:id`.

Images and Google Fonts load from their public CDN URLs and need internet access. `/admin` is a product overview only; it is not an authenticated management console and must not be exposed as a live admin system.
