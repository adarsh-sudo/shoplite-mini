# ShopLite

A small online store with a React front end, an Express API and a MongoDB
database.

## What it does

- Browse products in a responsive grid, with search, a category filter and
  sorting. The filters live in the URL, so a filtered view survives a reload
  and can be shared.
- Browse by category, with pagination.
- Product page with an image gallery, reviews, stock status and related
  products.
- Cart: add and remove items, clear it, see the item count in the header and a
  subtotal worked out from the items. The cart is kept in the browser
  (`localStorage`).
- Light and dark themes with a switch in the header (it starts light and
  remembers your choice), keyboard friendly, and colours checked for WCAG AA
  contrast in both themes.

## Built with

| | |
|---|---|
| Front end | React 19, React Router 7, Tailwind CSS 4, Vite 8 |
| API | Node.js, Express 5, Mongoose 9 |
| Database | MongoDB |

## Run it locally

You need Node.js 20.19+ (or 22.12+) and MongoDB running on your machine on the
default port (27017). To use MongoDB Atlas or other ports instead, see
`server/.env.example`.

```bash
npm install                  # front end dependencies
npm install --prefix server  # API dependencies
npm run seed                 # load 194 dummy products into the "shoplite" database
npm run dev:all              # start the API and the web app together
```

Then open http://localhost:5173.

The web app runs on port 5173 and the API on port 5000. `npm run seed` replaces
the products each time, so it is also how you reset the data.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev:all` | Web app and API together |
| `npm run dev` | Web app only |
| `npm run server` | API only (restarts when you edit a file) |
| `npm run seed` | Reset the products to the dummy data |
| `npm run build` | Production build of the web app |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | ESLint, for both the web app and the API |

## How it fits together

```
Browser (React, :5173)  ──fetch──▶  Express API (:5000)  ──Mongoose──▶  MongoDB ("shoplite")
```

- `src/api/product.js` is the only front end file that talks to the API.
  Components get products through it.
- The cart is React context plus a reducer, saved to `localStorage`. There are
  no accounts or orders, so the database only holds products.
- The API is read-only: `GET` endpoints for products, search, categories and a
  single product, with paging and sorting. They are listed in
  [`server/README.md`](server/README.md).
- The product data is a snapshot of the [DummyJSON](https://dummyjson.com)
  catalogue, stored in `server/data/products.json`.

## Project layout

```
src/
  api/          calls to the API
  components/   layout, product, cart and shared UI pieces
  context/      cart state
  hooks/        custom hooks
  pages/        one folder per route
  router/       route table
server/
  src/          Express app, Mongoose model, routes, controllers
  data/         dummy data
  scripts/      seed script
```

`frontend.md` holds the UI guidelines the styling follows, and the design
decisions (colours, type, spacing) are recorded at the top of `src/index.css`.

## Troubleshooting

- **"Couldn't load products" on every page.** The API isn't running. Start it
  with `npm run dev:all` (or `npm run server` next to `npm run dev`).
- **"No products found" everywhere.** The database is empty. Run
  `npm run seed`.
- **"Could not connect to MongoDB".** Start your MongoDB server, or set
  `MONGODB_URI` in `server/.env`.
- **Port already in use.** Set `PORT` in `server/.env`, and put
  `VITE_API_URL=http://localhost:<port>` in `.env.local` in the project root.
  (On macOS, port 5000 is often taken by AirPlay Receiver.)
- **Product photos missing.** The photos load from `cdn.dummyjson.com`, so they
  need an internet connection. Everything else works offline.
