# ShopLite: how the whole project works

This document explains ShopLite from the ground up: what it is, what the
frontend, backend and database each do, how they talk to each other, how every
important feature works, and why things were built the way they were. Read it
top to bottom once, then use the table of contents to jump back in.

- [1. The short version](#1-the-short-version)
- [2. Frontend, backend and database in plain words](#2-frontend-backend-and-database-in-plain-words)
- [3. The big picture](#3-the-big-picture)
- [4. What happens when you use the site](#4-what-happens-when-you-use-the-site)
- [5. The frontend in detail](#5-the-frontend-in-detail)
- [6. The backend in detail](#6-the-backend-in-detail)
- [7. The database in detail](#7-the-database-in-detail)
- [8. How the frontend and backend talk](#8-how-the-frontend-and-backend-talk)
- [9. Styling, themes and accessibility](#9-styling-themes-and-accessibility)
- [10. Running the project](#10-running-the-project)
- [11. Design decisions and why](#11-design-decisions-and-why)
- [12. What was checked, and what is not included](#12-what-was-checked-and-what-is-not-included)
- [13. Gotchas](#13-gotchas)
- [14. Glossary](#14-glossary)

---

## 1. The short version

ShopLite is a small online store. A visitor can:

- browse a grid of products,
- search, filter by category and sort,
- browse by category with pages,
- open a product to see its photos, reviews, stock and related products,
- add products to a cart and see a running total,
- switch between a light and a dark theme.

It is built from **three parts that run separately**:

| Part | What it is | Where the code is | Runs on |
|---|---|---|---|
| **Frontend** | A React app. Everything you see and click. | `src/` | Your browser (served by Vite on port 5173) |
| **Backend** | An Express server written in Node.js. It answers questions about products. | `server/` | Node.js, port 5000 |
| **Database** | MongoDB. It stores the products. | The `shoplite` database | MongoDB server, port 27017 |

The **cart is not in the database**. It lives in the browser (`localStorage`).
There are no accounts, orders or payments.

---

## 2. Frontend, backend and database in plain words

Think of a restaurant.

- The **frontend** is the dining room: the menu, the tables, the lighting.
  It is what the customer sees and touches. In ShopLite it runs *inside the
  visitor's browser*.
- The **backend** is the kitchen. The customer never goes in. It receives
  orders, prepares what was asked for and sends it out. In ShopLite it is a
  program running on a server.
- The **database** is the pantry: where all the ingredients are stored in an
  organised way. Only the kitchen goes in there.
- The **API** is the waiter. The dining room doesn't walk into the kitchen; it
  sends a request ("12 products in the category smartphones, cheapest first")
  and gets an answer back.

Why split things this way?

- The browser can't be trusted with the database. If the browser talked to the
  database directly, anyone could read or change anything. The backend is the
  gatekeeper: it decides what is allowed.
- Each part can change without breaking the others. As long as the waiter
  keeps taking the same orders, the dining room can be redecorated and the
  pantry can be reorganised.

---

## 3. The big picture

```
┌──────────────────────┐    HTTP requests (JSON)    ┌──────────────────────┐   Mongoose   ┌──────────────────┐
│       FRONTEND       │ ─────────────────────────▶ │       BACKEND        │ ───────────▶ │     DATABASE     │
│  React app (browser) │                            │  Express API (Node)  │              │     MongoDB      │
│  http://localhost:   │ ◀───────────────────────── │  http://localhost:   │ ◀─────────── │  database:       │
│  5173                │    JSON answers            │  5000                │   documents  │  shoplite        │
└──────────────────────┘                            └──────────────────────┘              └──────────────────┘
        │
        └── also keeps the cart and the theme choice in the browser's localStorage
```

| What | Port | Notes |
|---|---|---|
| Frontend (dev) | 5173 | Started by Vite (`npm run dev`) |
| Frontend (preview) | 4173 | `npm run preview` serves the production build |
| Backend API | 5000 | Express |
| MongoDB | 27017 | Runs as a service on your computer |

Two **folders** hold the two programs, and each has its own `package.json`:

```
shopLiteMini/            <- the frontend project (React + Vite)
  src/                   <- frontend source code
  server/                <- the backend project (Express + Mongoose)
```

---

## 4. What happens when you use the site

These walk-throughs show how the pieces cooperate. Follow one end to end and
the architecture clicks.

### 4.1 Opening the home page

1. The browser asks the Vite server for `/`. It returns `index.html` and the
   JavaScript bundle.
2. `src/main.jsx` starts React and shows the app.
3. The router (`src/router/index.js`) matches `/` to the `Home` page, wrapped
   in the `Layout` (header, content area, footer).
4. `Home` renders `ProductList`. On mount it calls
   `getProducts({ limit: 12 })` from `src/api/product.js`.
5. That function sends `GET http://localhost:5000/api/products?limit=12`.
6. The backend's product controller asks MongoDB for the first 12 products
   (sorted by `id`) and the total count, and replies with JSON.
7. `getProducts` reshapes each product (`toProduct`) and `ProductList` renders
   a grid of `ProductCard`s.
8. While waiting, the grid shows grey **skeleton** placeholders; if the request
   fails, it shows an error message instead.

### 4.2 Searching for "phone"

1. You type in the search box (`ProductFilters`). Every keystroke updates the
   box immediately.
2. A **debounce** waits until you stop typing for 300ms, so it doesn't fire a
   request per keystroke.
3. The text is written to the **URL**: `/products?q=phone`. The URL is the
   single source of truth for filters, so reloading or sharing the link keeps
   the same results.
4. `Products` reads `q` from the URL and passes it to `ProductList`, whose
   effect re-runs and calls `getProducts({ q: "phone", ... })`.
5. The API request is `GET /api/products/search?q=phone&limit=12`. The backend
   finds products whose title or description contains "phone".
6. If an earlier request is still in flight, it is cancelled with an
   `AbortController`, so a slow old answer can never overwrite a newer one.

### 4.3 Opening a product

1. Clicking a card goes to `/products/6`.
2. This route has a **loader** (`productDetailLoader`). React Router runs it
   *before* showing the page: it calls `getProductById("6")`, which requests
   `GET /api/products/6`.
3. While the loader runs on the first page load, a skeleton is shown. If the
   API says 404, the page shows "Product not found". If the request fails, the
   route's error screen is shown.
4. The page then shows the gallery, price, stock and reviews. `RelatedProducts`
   loads other products from the same category (`/api/products/category/...`)
   and shows up to four.

### 4.4 Adding to the cart

1. On the product page, "Add to cart" calls `addToCart(product)` from
   `useCart()`.
2. That dispatches an `add` action to the cart **reducer** in
   `src/context/CartProvider.jsx`. If the product is already in the cart,
   nothing changes; otherwise it is appended.
3. React re-renders everything that reads the cart: the count badge in the
   header jumps, and the cart page and its subtotal update.
4. An effect saves the cart to `localStorage`, so it survives a reload.
5. **No request goes to the backend.** The cart is purely a browser thing.

### 4.5 Switching the theme

1. The header's moon/sun button calls `toggleTheme()` from `useTheme()`.
2. The hook sets `data-theme="dark"` (or `"light"`) on the `<html>` element and
   saves the choice to `localStorage`.
3. The CSS has two sets of colour values: the light ones, and the dark ones
   under `:root[data-theme="dark"]`. Changing the attribute swaps them all at
   once.
4. A tiny script in `index.html` applies the saved theme *before the page is
   first painted*, so a returning visitor never sees a flash of the wrong theme.

---

## 5. The frontend in detail

### 5.1 Technology

| Tool | Version | What it does here |
|---|---|---|
| **React** | 19 | Builds the interface out of components |
| **React Router** | 7 | Maps URLs to pages without reloading the page |
| **Tailwind CSS** | 4 | Utility classes for styling, plus the design tokens |
| **Vite** | 8 | The dev server and the production build tool |
| **@fontsource** | 5 | Self-hosted Barlow fonts (no external font requests) |
| **ESLint** | 10 | Checks the code for mistakes |

### 5.2 Folder map

```
src/
  main.jsx            entry point: starts React
  index.css           design tokens (colours, type, spacing), base styles, themes
  router/index.js     which URL shows which page
  api/product.js      the ONLY file that talks to the backend
  context/            the cart: CartContext, CartProvider, useCart
  hooks/              useDebounce, useTheme (and useDocumentTitle, unused)
  utils/              formatPrice, formatCategoryName
  pages/              one folder per route (home, product, cart, about, not-found)
  components/
    layout/           Layout, Header, Footer, ThemeToggle
    product/          cards, lists, filters, gallery, categories, related
    cart/             cart rows, list, summary
    ui/               small reusable pieces: Button, Price, Notice, Skeleton, icons, ImageStrip
public/               static files (the favicon)
index.html            the single HTML page; React renders into <div id="root">
```

### 5.3 How the app starts

`index.html` contains an empty `<div id="root">` and loads `src/main.jsx`.
`main.jsx` does three things:

```jsx
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>              {/* the cart is available everywhere below */}
      <RouterProvider router={router}/>   {/* the pages */}
    </CartProvider>
  </StrictMode>
)
```

- **CartProvider** wraps the router so every page *and* the header can read the
  same cart.
- **StrictMode** is a development helper. It deliberately runs effects twice to
  expose bugs. That is why, in the browser's Network tab, you may see some
  requests cancelled (`ERR_ABORTED`): the app cancels the first copy on purpose.

### 5.4 Routing

`src/router/index.js` is the route table. `Layout` is the parent of every
page, so the header and footer are shared.

| URL | Page | Notes |
|---|---|---|
| `/` | `Home` | Hero panel + 12 featured products |
| `/products` | `Products` | Search, category filter, sort. State is in the URL. |
| `/products/:productId` | `ProductDetail` | Has a **loader**, a loading fallback and an error boundary |
| `/category-list` and `/category-list/:categoryName` | `Category` | Category chips; shows products once one is picked |
| `/cart` | `Cart` | Cart items and the summary |
| `/about` | `About` | Static text |
| anything else | `NotFound` | The 404 page |

`Layout` also contains a "skip to content" link and the `<main>` area, so
keyboard users can jump past the navigation.

### 5.5 Pages and components

**Pages** (`src/pages`) assemble components for one URL. **Components**
(`src/components`) are reusable pieces.

| Component | What it does |
|---|---|
| `Header` | Wordmark, nav links, theme button, cart link with a count badge |
| `Footer`, `Layout`, `ThemeToggle` | Page chrome |
| `ProductList` | Fetches and shows a grid of products; handles loading, error and empty |
| `ProductCard` | One product tile: photos, name, price, stock |
| `ProductFilters` | The search box, category select and sort select |
| `ProductDetailCard` | Title, price sticker, stock, "Add to cart", reviews |
| `ProductGallery` | Big image with clickable thumbnails (product page) |
| `RelatedProducts` | Up to 4 other products in the same category |
| `CategoryCard` | One category chip |
| `CategoryProducts` | Products in a category, 9 per page, with pagination |
| `CartList`, `CartCard`, `CartSummary` | The cart rows, remove buttons, item count and subtotal |
| `Button` | The three button styles: primary, secondary, danger |
| `Price` | Shows a price with big dollars and raised cents |
| `Notice` | A message box for errors, empty states and "not found" |
| `Skeleton` | Grey placeholders shown while data loads |
| `ImageStrip` | The swipeable photo strip on product cards |
| `icons` | The small SVG icons |

### 5.6 The data layer: `src/api/product.js`

This is the only file that knows the backend exists. Components never call
`fetch` themselves; they call these functions:

| Function | Request it sends | Returns |
|---|---|---|
| `getProducts({ limit, q, category, sort, signal })` | `/api/products`, or `/search`, or `/category/:cat` | Array of products |
| `getProductById(id, signal)` | `/api/products/:id` | One product, or `null` if it doesn't exist |
| `getCategoryList()` | `/api/products/category-list` | Array of category names (fetched once, then cached) |
| `getProductsByCategory(category, signal)` | `/api/products/category/:cat?limit=0` | All products in the category |

Helpers inside the file:

- **`request(url, signal)`** wraps `fetch`: a `404` returns `null`; any other
  failure throws an `Error`, which the component turns into an error message.
- **`toProduct(p)`** converts the API's shape into the shape the components use
  (`title` becomes `name`, `images` becomes `image`). Components never see raw
  API fields.
- **Search and category together.** The API can search *or* filter by
  category in one request. When the user does both, the code searches
  (`limit=0`, everything that matches) and then narrows by category in
  JavaScript. This is deliberate and unchanged from the original design.
- **Cancelling requests.** All the functions except `getCategoryList` take an
  `AbortSignal`. A component that unmounts or changes its filters aborts the
  old request.
- **`getCategoryList` is cached.** The list rarely changes, so it is fetched
  once and shared. It deliberately ignores abort signals (aborting it for one
  caller would break it for all) and forgets a failed attempt so it can retry.

The API address is `http://localhost:5000` by default. Set `VITE_API_URL` to
change it.

### 5.7 State: where everything lives

"State" is data that changes while the app runs. ShopLite keeps it in four
different places, each chosen on purpose:

| Kind of state | Where it lives | Why |
|---|---|---|
| Search text, category, sort, `limit` | **The URL** (`/products?q=...`) | Reload-safe and shareable; Back/Forward work |
| What a list is currently showing (`products`, `loading`, `error`) | **Component state** (`useState`) | Only that list cares |
| The cart | **Context + reducer**, saved to **localStorage** | Header and several pages share it; survives reloads |
| Theme | **`<html data-theme>`** + **localStorage** | CSS reads the attribute; survives reloads |

#### The cart

`src/context/` has three small files:

- `CartContext.js` creates the context (a shared "box" of data).
- `CartProvider.jsx` holds the state and puts it in the box.
- `useCart.js` is the hook components call to read the box. It throws a clear
  error if used outside a provider.

The state is managed by a **reducer**, a function that takes the current cart
and an action and returns the new cart:

```js
function cartReducer(cart, action) {
  switch (action.type) {
    case "add":    return cart.some(i => i.id === action.product.id) ? cart : [...cart, action.product];
    case "remove": return cart.filter(i => i.id !== action.product.id);
    case "clear":  return [];
  }
}
```

What the cart provides: `cartItems`, `itemCount`, `subtotal`, `addToCart`,
`removeFromCart`, `clearCart`.

Details worth knowing:

- **No quantities.** Adding a product that is already in the cart does
  nothing. So `itemCount` is the number of *different* products.
- **Totals are derived, not stored.** `itemCount` and `subtotal` are
  calculated from `cartItems` on every render. Nothing can drift out of sync.
- **Money is summed in cents.** `Math.round(price * 100)` per item, divided by
  100 at the end, because floating point numbers misbehave
  (`0.1 + 0.2 !== 0.3`).
- **Persistence.** The cart is read from `localStorage` once on start
  (`useReducer`'s lazy initialiser) and saved after every change (`useEffect`).
  Reading is wrapped in `try/catch`; saving is not (see
  [Gotchas](#13-gotchas)).
- **The cart stores a copy of each product** as it was when added. If the price
  later changed in the database, the cart would still show the old price.

#### The product lists

`ProductList`, `CategoryProducts`, `RelatedProducts` and `Category` all follow
the same pattern:

```jsx
const [state, setState] = useState({ products: [], loading: true, error: null })

useEffect(() => {
  const controller = new AbortController()
  getProducts({ ..., signal: controller.signal })
    .then(data => setState({ products: data, loading: false, error: null }))
    .catch(err => { if (err.name !== 'AbortError') setState({ ..., error: err.message }) })
  return () => controller.abort()      // cleanup: cancel the request
}, [q, category, sort, limit])         // re-run when these change
```

Every list then shows exactly one of: **skeleton** (loading), **error notice**,
**empty notice**, or **the products**.

### 5.8 Hooks and utilities

| File | What it does |
|---|---|
| `hooks/useDebounce.js` | Returns a value that only updates once it has stopped changing for 300ms. Used by the search box. |
| `hooks/useTheme.js` | Reads/saves the theme, keeps `<html data-theme>` in sync, returns `{ theme, toggleTheme }` |
| `hooks/useDocumentTitle.js` | Sets the browser tab title. **Written but not used yet.** |
| `utils/formatPrice.js` | `5` becomes `$5.00`, `36999.99` becomes `$36,999.99` |
| `utils/formatCategoryName.js` | `mens-shirts` becomes `Mens Shirts` |

### 5.9 Loading, error and empty states

Every place that shows data handles all four situations, not just the happy
path:

| Situation | What the user sees |
|---|---|
| Loading | Grey skeleton shapes in the same layout as the real content, so nothing jumps |
| Error | A red notice with an icon, the reason, and what to try |
| Empty | A neutral notice ("No products found") or an invitation (the empty cart links to Products) |
| Not found | "Product not found" on the product page; a full 404 page for unknown URLs |

---

## 6. The backend in detail

### 6.1 Technology and layout

| Tool | Version | What it does |
|---|---|---|
| **Node.js** | 20.19+ | Runs JavaScript outside the browser |
| **Express** | 5 | The web framework: receives requests, sends responses |
| **Mongoose** | 9 | Talks to MongoDB and defines the shape of a product |
| **cors** | 2 | Decides which websites may call the API from a browser |
| **dotenv** | 18 | Loads settings from an optional `server/.env` file |

```
server/
  src/
    index.js                    entry: connect to MongoDB, then start listening
    app.js                      builds the Express app (CORS, routes, errors)
    config.js                   reads settings (port, database address, allowed origins)
    routes/productRoutes.js     URL -> handler mapping
    controllers/productController.js   what each endpoint does
    models/Product.js           the Mongoose schema (shape of a product)
    middleware/errorHandlers.js 404 and error responses
  scripts/seed.js               loads the dummy data into MongoDB
  data/products.json            the dummy data (194 products)
  .env.example                  documents the settings
```

The layers are the usual ones: **route** (which URL) → **controller** (what to
do) → **model** (how the data looks) → **database**.

### 6.2 Starting up (`src/index.js`)

1. Connect to MongoDB. If that fails, print a clear message and exit.
2. If the `products` collection is empty, print a warning telling you to run
   `npm run seed`.
3. Build the Express app and listen on the port. If the port is taken, say so
   and exit.
4. On Ctrl+C, stop accepting requests, close the database connection, exit.

### 6.3 The app (`src/app.js`)

In order, a request passes through:

1. **CORS**: allows only the configured frontend origins, and only `GET`/`HEAD`.
2. **`GET /api/health`**: `200 {"status":"ok"}` when the database is connected,
   otherwise `503`.
3. **`/api/products/*`**: the product routes below.
4. **404 handler**: any other URL gets `{"message":"Route not found"}`.
5. **Error handler**: anything that throws gets a generic 500 (details are
   logged on the server, never sent to the browser).

### 6.4 The endpoints

All `GET`. All under `/api/products`.

| Endpoint | Returns |
|---|---|
| `/` | A page of products |
| `/search?q=phone` | Products whose **title or description** contains the text (case-insensitive) |
| `/category/:category` | Products in one category, e.g. `/category/smartphones` |
| `/category-list` | Array of all category names |
| `/:id` | One product, or `404 {"message":"Product not found"}` |

List endpoints share these options (all optional):

| Option | Meaning |
|---|---|
| `limit` | Page size. Default 30. `0` means "everything". |
| `skip` | How many to skip, for paging |
| `sortBy` | `id` (default), `title`, `price`, `stock` or `rating` |
| `order` | `asc` (default) or `desc` |

A list answer looks like this (shortened):

```json
{
  "products": [
    { "id": 1, "title": "Essence Mascara Lash Princess", "price": 9.99,
      "stock": 99, "category": "beauty", "images": ["…"], "reviews": [ … ] }
  ],
  "total": 194,
  "skip": 0,
  "limit": 12
}
```

`total` is how many products matched *before* paging, so a frontend can work
out how many pages exist.

Route order matters in `productRoutes.js`: the fixed paths (`/search`,
`/category-list`, `/category/:category`) are declared **before** `/:id`.
Otherwise Express would treat the word "search" as a product id.

### 6.5 The controllers

`controllers/productController.js` is where the logic is. The notable parts:

- **Forgiving inputs.** `limit`/`skip` that aren't whole numbers ≥ 0 fall back
  to defaults instead of failing. Unknown `sortBy` values are ignored.
- **Stable sorting.** Ties are broken by `id`, so paging through products with
  the same price never repeats or skips one.
- **Natural, case-insensitive title sort.** Uses a MongoDB *collation*
  (`locale: "en"`, `strength: 2`, `numericOrdering: true`), so "iPhone 5s"
  comes before "iPhone 12" and "Galaxy S7" before "Galaxy S10".
- **Safe search.** The search text is escaped before being used as a pattern, so
  typing `(` or `c++` searches for those characters instead of breaking the
  query, and it is capped at 100 characters.
- **Strict ids.** `/:id` only accepts digits (`^\d+$`); anything else is a 404.
- **No internals leak.** The MongoDB `_id` is removed (`select("-_id")`); the
  frontend only ever sees the numeric `id`.
- **Fast reads.** Queries use `.lean()` (plain objects instead of full Mongoose
  documents), and the page and the total count are fetched in parallel.

### 6.6 Settings (`config.js`)

| Setting | Default | Meaning |
|---|---|---|
| `PORT` | `5000` | Where the API listens |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/shoplite` | Which database to use |
| `CLIENT_ORIGIN` | Vite dev and preview ports on `localhost` and `127.0.0.1` | Websites allowed to call the API |

Every setting has a working default, so the server runs without a `.env`
file. A `server/.env` file, if present, is found no matter where you start the
server from. Passwords in a connection string are masked (`***`) in logs.

---

## 7. The database in detail

**MongoDB** is a *document database*. Instead of tables with rows, it stores
JSON-like **documents** in **collections**. For ShopLite:

- database: **`shoplite`**
- collection: **`products`** (one document per product, 194 in total)

A product document (the fields that matter):

| Field | Type | Example / note |
|---|---|---|
| `id` | Number, unique | `6`. The id the website's URLs use |
| `title` | String | "Calvin Klein CK One" |
| `description` | String | |
| `category` | String | `fragrances`. A "slug": lowercase with hyphens |
| `price` | Number | `49.99` |
| `discountPercentage`, `rating` | Number | |
| `stock` | Number | `0` means out of stock |
| `tags` | Array of strings | |
| `brand`, `sku` | String | `brand` is missing on about half the products |
| `weight`, `dimensions` | Number / object | |
| `warrantyInformation`, `shippingInformation`, `returnPolicy` | String | |
| `availabilityStatus`, `minimumOrderQuantity` | String / Number | |
| `images` | Array of URLs | Product photos |
| `thumbnail` | URL | |
| `reviews` | Array of objects | `rating`, `comment`, `date`, `reviewerName`, `reviewerEmail` |
| `createdAt`, `updatedAt` | Date | Added automatically by Mongoose |

**Mongoose** is the bridge between the Node code and MongoDB. `models/Product.js`
defines a **schema**: the allowed fields, their types and rules (for example
`price` can't be negative, a review's `rating` must be 1 to 5). Mongoose
refuses to save a document that breaks the rules.

**Indexes** are lookup shortcuts: `id` has a *unique* index (no two products can
share an id, and finding one is instant), and `category` is indexed.

**The seed script** (`npm run seed`) fills the database. It:

1. reads `data/products.json`,
2. validates every record against the schema first (so a bad record can't
   leave the collection half-filled),
3. deletes the existing documents in `shoplite.products`,
4. inserts all 194.

Running it again resets the data to the original. It only ever touches the
`shoplite.products` collection.

**About the data.** `products.json` is a snapshot of the free
[DummyJSON](https://dummyjson.com) catalogue: 194 products in 24 categories.
Two things differ from the source: the photos are still hosted on
`cdn.dummyjson.com` (the image URLs point there), and one review date on
product 1 was moved by a minute so that two reviews no longer share the same
reviewer-and-timestamp pair (the product page uses that pair as a React key).

---

## 8. How the frontend and backend talk

### 8.1 HTTP and JSON

The frontend sends an **HTTP request** (`GET /api/products/6`); the backend
sends back an **HTTP response**: a status code (`200` OK, `404` not found,
`500` server error) plus a body in **JSON**, a text format both sides understand.

### 8.2 CORS: why the browser needs permission

The page comes from `localhost:5173` but calls `localhost:5000`. Those are
different **origins** (different ports count), and browsers block a page from
reading another origin's data unless that server says it's allowed. The
backend's CORS settings send the header `Access-Control-Allow-Origin` only for
the frontend's origins, and only for `GET`. Any other website that tries to
call the API gets no permission header, so the browser refuses to hand it the
data (the ShopLite page would then show a clear error message).

### 8.3 The contract

The frontend and backend agree on a "contract": the URLs, the options, and the
shape of the JSON. This API deliberately mirrors the shape of DummyJSON's, which
is what the frontend was originally built against. That is why moving from
DummyJSON to this backend changed only **one line** in the frontend (the base
URL). The contract was kept; only the thing behind it changed.

---

## 9. Styling, themes and accessibility

### 9.1 Design tokens

All colours, fonts, sizes, radii and shadows are defined once, as named values
("tokens") at the top of `src/index.css`, for example `--color-brand` or
`--color-ink`. Components use names like `bg-brand` and `text-ink` instead of
raw colour codes. To restyle the site, you change a token in one place.

The `frontend.md` file in the project root is the set of UI guidelines the
styling follows (hierarchy, spacing, states, accessibility, copywriting). The
decisions made for ShopLite are recorded in the comment at the top of
`index.css`.

### 9.2 The look

- **Palette.** From the project's brief: pastel purple `#C5ADC5` and light steel
  blue `#B2B5E0`, with neutral accents. The pastels are used as **fills**
  (hero panel, price stickers, cart count, footer band). They are too light for
  text, so a deeper plum `#5F4561` carries text links, focus rings and the main
  button.
- **Type.** Barlow for text, Barlow Semi Condensed (bold) for headings and
  prices. Both are installed with the project, not loaded from the internet.
- **The price motif.** Prices are shown the way shelf labels print them: big
  dollars, small raised cents (`$49⁹⁹`). On the product page and in the cart the
  price sits on a pastel-purple "sticker".
- **Motion.** Small and purposeful: the cart count pops when it changes,
  skeletons pulse, buttons dip slightly when pressed. Everything is switched off
  for visitors who set "reduce motion" in their system.

### 9.3 Light and dark theme

The site starts **light** and ignores the browser's own dark-mode preference.
The header button switches to dark and back, and remembers the choice (see
[4.5](#45-switching-the-theme)). The dark colours live in one block,
`:root[data-theme="dark"]`, in `index.css`.

### 9.4 Accessibility

- Semantic HTML: a real `<nav>`, `<main>`, headings in order (one `<h1>` per
  page), lists for product grids, labelled form fields.
- A "skip to content" link; visible focus rings on everything you can tab to.
- Buttons and nav links are at least 44 pixels tall (category chips are 40 with
  a mouse and 44 on touch screens).
- Text colours were checked against the WCAG AA contrast rules in both themes.
- Colour is never the only signal: the current nav link is underlined, errors
  have an icon and words, the selected category chip is filled and has
  `aria-current`.
- Prices are announced in full ("$1,299.99") by screen readers even though they
  are drawn in pieces.

### 9.5 Responsive layout

It is designed from a 375-pixel-wide phone up. On a phone the header becomes two
rows, product grids use two columns, and the cart summary moves below the list;
on a wide screen the grid grows to four columns and the cart summary sits beside
the list.

---

## 10. Running the project

You need Node.js 20.19+ (or 22.12+) and a running MongoDB.

```bash
npm install                  # frontend dependencies
npm install --prefix server  # backend dependencies
npm run seed                 # put the 194 products into MongoDB
npm run dev:all              # start the backend and the frontend together
```

Then open http://localhost:5173.

| Command | What it does |
|---|---|
| `npm run dev:all` | Frontend and backend together (stop both with Ctrl+C) |
| `npm run dev` | Frontend only |
| `npm run server` | Backend only (restarts when you edit a server file) |
| `npm run seed` | Reset the products in the database |
| `npm run build` | Make the optimised production version of the frontend in `dist/` |
| `npm run preview` | Serve that production build on port 4173 |
| `npm run lint` | Check the code with ESLint |

**Hot reload.** In development, saving a frontend file updates the browser
instantly (Vite), and saving a backend file restarts the server automatically
(`node --watch`).

**Dev vs production build.** `npm run dev` serves your code as-is for fast
editing. `npm run build` bundles, minifies and optimises it into `dist/`. The
build is what you would host; `dist/` is generated, so it isn't edited or
committed.

**Troubleshooting** (the full list is in `README.md`):

| Symptom | Likely cause |
|---|---|
| "Couldn't load products" everywhere | The backend isn't running |
| "No products found" everywhere | The database is empty: run `npm run seed` |
| "Could not connect to MongoDB" | MongoDB isn't running |
| Port already in use | Change `PORT` in `server/.env` and set `VITE_API_URL` for the frontend |
| Photos missing | Offline: photos load from `cdn.dummyjson.com` |

---

## 11. Design decisions and why

| Decision | Why |
|---|---|
| **The API copies DummyJSON's URLs and JSON shape.** | The frontend only needed its base URL changed. Existing behaviour stayed identical. |
| **Search matches title and description only.** | Exactly what DummyJSON matched, so results stayed the same. Adding brand or tags is a one-line change in the controller. |
| **Sorting is case-insensitive with numeric ordering.** | Matches what the site showed before: "iPhone 5s" before "iPhone 12". |
| **Filters live in the URL.** | A filtered view survives a reload and can be shared. Back/Forward work. |
| **One file talks to the API.** | If the API changes, one file changes. Components stay simple. |
| **Totals are derived, in cents.** | Nothing can go stale, and money maths stays exact. |
| **The cart is in the browser, not the database.** | There are no accounts, so there is nobody to attach a cart to. |
| **Requests are cancelled when no longer needed.** | A slow old response can't overwrite a newer one. |
| **Every list handles loading, error and empty.** | Real users hit those states constantly. |
| **Colours are tokens.** | One place to restyle; both themes stay consistent. |
| **Starts light; the switch is a user choice.** | Predictable first impression; dark is opt-in. |
| **The backend is its own folder and package.** | Frontend and backend can be run, updated and (later) hosted separately. |
| **The backend is read-only.** | The site only needs to read products, and a smaller surface is easier to secure. |
| **Every backend setting has a default.** | It runs with no configuration on a normal dev machine. |

---

## 12. What was checked, and what is not included

### Checked

The project is not covered by automated tests inside the repository. It was
verified by running scripts from outside the project (kept out of the repo):

- **A from-scratch run** in a clean copy: install, seed (into a throwaway
  database), lint, build, preview and an end-to-end click-through all worked.
- **A crawl of 468 pages**: every product page, every category and 16
  filter/sort views, at desktop and phone size, with no console errors, broken
  images, horizontal overflow or heading problems.
- **Behaviour checks** (30): cart add/remove/clear, totals, persistence,
  search debounce, sort, category filter, pagination, empty and not-found states.
- **Accessibility audits** (axe-core) across every page, in both themes and
  both screen sizes: no colour-contrast problems.
- **The API against DummyJSON**: 21 request shapes plus all 194 products by id
  returned the same results while the backend mirrored it.
- **The theme switch**: 22 checks (see section 9.3), including a browser that
  prefers dark still starting light and a reload without a flash.

### Not included (on purpose, or not yet)

- No user accounts, login, checkout, payments or orders.
- No quantities in the cart (a product is either in it or not).
- The API is read-only: no creating, editing or deleting products.
- No admin screens.
- No automated tests in the repository.
- Not deployed anywhere: it runs locally. Hosting it would need the backend and
  a hosted database (such as MongoDB Atlas) as well as the frontend.
- Product photos are not self-hosted (668 images, about 29 MB, still on
  `cdn.dummyjson.com`).

---

## 13. Gotchas

- **Unused files.** `src/components/product/ProductFilter.jsx` (singular) is an
  unfinished, unused file and is the cause of the 5 errors `npm run lint`
  reports. `src/hooks/useDocumentTitle.js` works but isn't used by any page.
  The real filter component is `ProductFilters.jsx` (plural).
- **A blocked browser storage breaks the cart.** `CartProvider` saves to
  `localStorage` without a `try/catch`. In a browser set to block all site
  storage, the app renders a blank page. (Reading is protected; saving isn't.)
- **Cancelled requests are normal.** `ERR_ABORTED` in the Network tab comes
  from the app cancelling stale requests, plus StrictMode's double effects in
  development.
- **Duplicate review keys.** The review list uses `reviewerEmail-date` as a React
  key. That's fine for real data, but the original sample data had two reviews
  that collided on product 1; the seed data was adjusted for it.
- **Image strip and keyboards.** The swipeable photo strip on product cards
  triggers an automated accessibility warning ("scrollable region must be
  keyboard accessible"). Its arrow buttons do make it keyboard operable, but the
  structure is flagged.
- **`localhost` can mean two things.** On some machines `localhost` resolves to
  IPv6 (`::1`) and on others to IPv4 (`127.0.0.1`). The backend listens on both,
  and the allowed-origins list includes both spellings.
- **A stray old npm on this computer.** `C:\Users\write\node_modules` contains
  npm 2.15, installed by accident through a stray `package.json` in the home
  folder. npm adds every parent folder's `node_modules/.bin` to the PATH of
  scripts, so an `npm ...` command *inside* a package.json script runs that
  ancient version. That is why this project's scripts call `node` and `vite`
  directly instead of calling `npm`. Typing `npm` yourself in a terminal is
  unaffected. Running `cd ~ && npm uninstall latest` removes it.
- **Starting a project without `npm init` installs into the wrong place.** If a
  folder has no `package.json`, npm walks up and installs into the nearest
  parent that has one. That is probably how the stray npm got into the home
  folder.

---

## 14. Glossary

| Term | Meaning |
|---|---|
| **API** | A set of URLs a program can call to get or change data. The "waiter" between frontend and backend. |
| **Endpoint** | One URL of an API, e.g. `/api/products/6`. |
| **HTTP request / response** | The question a client sends, and the server's answer (status code + body). |
| **JSON** | A text format for data: `{ "id": 6, "title": "..." }`. |
| **REST** | A common style for APIs: URLs name things, HTTP verbs (`GET`, `POST`...) say what to do. |
| **CORS** | The browser rule that blocks a page from reading another origin's data unless that server allows it. |
| **Origin** | Protocol + host + port, e.g. `http://localhost:5173`. |
| **SPA (single-page app)** | A site that loads one HTML page and swaps content with JavaScript instead of loading new pages. |
| **Component** | A reusable piece of interface written as a function (`ProductCard`). |
| **Props** | The inputs a component receives (`<ProductCard product={...} />`). |
| **State** | Data that changes over time and makes the interface update (`useState`). |
| **Hook** | A function starting with `use` that lets a component use React features (`useState`, `useEffect`, your own `useCart`). |
| **Effect** | Code that runs after rendering, e.g. fetching data (`useEffect`). Its returned function cleans up. |
| **Context** | A way to share data with many components without passing props through every level. |
| **Reducer** | A function `(state, action) => newState` that centralises how state changes. |
| **Route** | A mapping from a URL to a page. |
| **Loader** | A React Router function that fetches a route's data before the page is shown. |
| **Query string** | The `?q=phone&sort=price-asc` part of a URL. |
| **localStorage** | Small key-value storage in the browser that survives reloads. |
| **Debounce** | Waiting until something stops changing before acting (used by the search box). |
| **AbortController** | The standard way to cancel an in-flight `fetch`. |
| **Skeleton** | A grey placeholder shaped like content that is still loading. |
| **Design token** | A named design value (a colour, a size) defined once and reused. |
| **Environment variable** | A setting supplied from outside the code (`PORT`, `MONGODB_URI`, `VITE_API_URL`). |
| **Database / collection / document** | The store / a group of similar records / one record. |
| **Schema** | The rules for what a document looks like (fields and types). |
| **Mongoose** | A library that lets Node code define schemas and query MongoDB. |
| **Index** | A lookup shortcut that makes finding documents fast (and can enforce uniqueness). |
| **Seed** | Filling a database with starting data. |
| **Collation** | MongoDB's rules for comparing text, e.g. ignoring upper/lower case. |
| **Middleware** | A function that sees every request on its way through Express (CORS, error handling). |
| **Vite** | The tool that serves the frontend in development and bundles it for production. |
| **Tailwind CSS** | A styling approach using many small utility classes (`px-4`, `text-ink`). |
| **WCAG** | The web accessibility guidelines; "AA" is the standard level aimed for here. |
| **Lint** | Automatic checking of code for mistakes and style problems (ESLint). |
