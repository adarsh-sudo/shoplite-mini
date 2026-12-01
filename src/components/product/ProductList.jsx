import ProductCard from "./ProductCard"
import { useState, useEffect } from "react"
import { getProducts } from "../../api/product"
import Notice from "../ui/Notice"
import { ProductGridSkeleton } from "../ui/Skeleton"

// Shared by the real grid and its loading skeleton so nothing jumps
const GRID = "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4"

function ProductList({ q, category, sort, limit }) {

  const [state, setState] = useState({ products: [], loading: true, error: null })
  const { products, loading, error } = state

  useEffect(() => {
    const controller = new AbortController()

    getProducts({ q, category, sort, limit, signal: controller.signal })
      .then(data => {
        setState({ products: data, loading: false, error: null })
      })
      .catch(err => {
        if (err.name === 'AbortError') return
        setState({ products: [], loading: false, error: err.message })
      })

    return () => controller.abort()
  }, [q, category, sort, limit])

  if (loading) return <ProductGridSkeleton className={GRID} />
  if (error) {
    return (
      <Notice tone="danger" title="Couldn't load products">
        {error}. Check your connection and refresh the page.
      </Notice>
    )
  }

  if (products.length === 0) {
    return (
      <Notice title="No products found">
        Nothing matches right now. Try a different search, category or sort.
      </Notice>
    )
  }

  return (
    <ul className={GRID}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  )
}

export default ProductList
