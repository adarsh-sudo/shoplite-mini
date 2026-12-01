import ProductList from "../../components/product/ProductList"
import ProductFilters from "../../components/product/ProductFilters"
import { useSearchParams } from "react-router"

// Filters come from the URL, e.g. /products?q=laptop&sort=price-asc&limit=10
function Products() {
  const [searchParams, setSearchParams] = useSearchParams()
  // Ignore a missing or non-numeric ?limit= so the API default (12) applies
  const limit = Number(searchParams.get('limit'))

  const q = searchParams.get('q') ?? ''
  const category = searchParams.get('category') ?? ''
  const sort = searchParams.get('sort') ?? ''

  // Merge a patch into the URL; empty values are removed. replace keeps
  // history from filling up with every filter tweak. The functional form
  // reads the latest params and preserves any others, such as ?limit=.
  const updateFilters = (patch) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev)
      for (const [key, value] of Object.entries(patch)) {
        if (value) next.set(key, value)
        else next.delete(key)
      }
      return next
    }, { replace: true })
  }

  return (
    <div className="page-container py-8">
      <h1 className="sr-only">Products</h1>
      <ProductFilters q={q} category={category} sort={sort} onChange={updateFilters} />
      <div className="mt-8">
        <ProductList
          q={q || undefined}
          category={category || undefined}
          sort={sort || undefined}
          limit={limit > 0 ? limit : undefined}
        />
      </div>
    </div>
  )
}

export default Products
