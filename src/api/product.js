// The ShopLite Express API (see /server). Set VITE_API_URL to point elsewhere.
const BASE_URL = `${import.meta.env.VITE_API_URL ?? 'http://localhost:5000'}/api/products`

// Map API fields to the shape the components expect
function toProduct(p) {
  return {
    id: p.id,
    name: p.title,
    price: p.price,
    stock: p.stock,
    category: p.category,
    image: p.images,
    reviews: p.reviews
  }
}

async function request(url, signal) {
  const res = await fetch(url, { signal })
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`Request failed: ${res.status}`)
  return res.json()
}

// Component-facing sort fields -> DummyJSON's sortBy fields
const SORT_FIELDS = { name: 'title', price: 'price', stock: 'stock' }

// All parameters are optional; q, category and sort only apply when given.
// sort is "<field>-<asc|desc>", e.g. "name-desc" or "price-asc".
export async function getProducts({ limit = 12, q, category, sort, signal } = {}) {
  const params = new URLSearchParams({ limit })

  if (sort) {
    const [field, order = 'asc'] = sort.split('-')
    if (SORT_FIELDS[field]) {
      params.set('sortBy', SORT_FIELDS[field])
      params.set('order', order)
    }
  }

  // DummyJSON can't search and filter by category in one request, so search
  // server-side and narrow by category afterwards when both are given.
  const cat = category?.toLowerCase()
  let path = ''
  if (q) {
    path = '/search'
    params.set('q', q)
    if (cat) params.set('limit', 0) // fetch all matches, apply limit after filtering
  } else if (cat) {
    path = `/category/${encodeURIComponent(cat)}`
  }

  const data = await request(`${BASE_URL}${path}?${params}`, signal)
  if (!data) return []

  let products = data.products.map(toProduct)
  if (q && cat) {
    products = products.filter(p => p.category === cat)
    if (limit > 0) products = products.slice(0, limit)
  }
  return products
}

// Resolves to null when the product doesn't exist
export async function getProductById(id, signal) {
  const data = await request(`${BASE_URL}/${id}`, signal)
  return data ? toProduct(data) : null
}

// The category list rarely changes, so it is fetched once and shared. The
// shared request deliberately ignores callers' abort signals: aborting it
// for one caller (e.g. Strict Mode's effect remount) would fail it for all.
// Callers should check their own signal before using the result.
let categoryListPromise = null

export function getCategoryList() {
  if (!categoryListPromise) {
    categoryListPromise = request(`${BASE_URL}/category-list`)
      .then(data => data ?? [])
      .catch(err => {
        categoryListPromise = null // don't cache failures, allow a retry
        throw err
      })
  }
  return categoryListPromise
}

export async function getProductsByCategory(category, signal) {
  const data = await request(`${BASE_URL}/category/${category}?limit=0`, signal)
  return data ? data.products.map(toProduct) : []
}