# ShopLite API

Express + MongoDB (Mongoose) backend for the ShopLite frontend. It serves the
same product data the frontend used to fetch from DummyJSON, from your own
database.

## Run it

You need MongoDB running locally (default `mongodb://127.0.0.1:27017`), or a
MongoDB Atlas connection string in `MONGODB_URI` (see `.env.example`).

```bash
cd server
npm install
npm run seed   # loads 194 dummy products into the "shoplite" database
npm run dev    # API on http://localhost:5000, reloads when you edit a file
```

Then, from the project root, start the frontend as usual (`npm run dev`). It
calls the API on `http://localhost:5000`. If the API lives somewhere else, set
`VITE_API_URL` (for example in `.env.local` in the project root).

From the project root, `npm run server` and `npm run seed` do the same as the
commands above, and `npm run dev:all` starts the API and the web app together.
Node.js 20.19 or newer is required.

`npm run seed` replaces the `products` collection each time, so it is safe to
re-run to get back to the original data. It only touches the database named in
`MONGODB_URI`.

## Endpoints

All `GET`, all under `/api`. List endpoints return
`{ products, total, skip, limit }`.

| Endpoint | What it returns |
|---|---|
| `/products` | Products, 30 per page by default |
| `/products/search?q=phone` | Products whose title or description contains the text |
| `/products/category/:category` | Products in one category, e.g. `smartphones` |
| `/products/category-list` | Array of category names |
| `/products/:id` | One product, or `404` if there is none |
| `/health` | `200` when the database is connected |

The list endpoints share these query options:

- `limit`: page size. `0` means everything.
- `skip`: how many products to skip (for paging).
- `sortBy`: `id` (default), `title`, `price`, `stock` or `rating`.
- `order`: `asc` (default) or `desc`.

## Settings

| Variable | Default |
|---|---|
| `PORT` | `5000` |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/shoplite` |
| `CLIENT_ORIGIN` | the Vite dev and preview ports on `localhost` and `127.0.0.1` |

## Layout

```
server/
  data/products.json            dummy data (snapshot of the DummyJSON catalogue)
  scripts/seed.js               npm run seed
  src/index.js                  connects to MongoDB, then starts the server
  src/app.js                    Express app: CORS, routes, error handling
  src/models/Product.js         Mongoose schema
  src/controllers/              request handlers
  src/routes/                   URL to handler mapping
```

## About the data

`data/products.json` is a snapshot of the DummyJSON catalogue (194 products, 24
categories). Two things differ from the source:

- Product images are still loaded from `cdn.dummyjson.com`, because that is
  where the image URLs in the data point.
- One review date on product 1 was moved forward by a minute. Two of its
  reviews had the same reviewer and the same timestamp, and the product page
  uses that pair as a React key, which produced a duplicate-key warning.
