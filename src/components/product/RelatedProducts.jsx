import { useEffect, useState } from "react"
import { getProductsByCategory } from "../../api/product"
import ProductCard from "./ProductCard"
import Notice from "../ui/Notice"
import { ProductGridSkeleton } from "../ui/Skeleton"

const MAX_RELATED = 4

// Shared by the real grid and its loading skeleton so nothing jumps
const GRID = "grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4"

function RelatedProducts({ category, productId }) {
  // status: 'loading' | 'error' | 'success'
  const [results, setResults] = useState({ category, status: 'loading', products: [], error: null })

  useEffect(() => {
    const controller = new AbortController()

    getProductsByCategory(category, controller.signal)
      .then(products => {
        if (controller.signal.aborted) return
        setResults({ category, status: 'success', products, error: null })
      })
      .catch(err => {
        if (controller.signal.aborted) return
        setResults({ category, status: 'error', products: [], error: err.message })
      })

    return () => controller.abort()
  }, [category])

  // Results for a previous category count as still loading
  const status = results.category === category ? results.status : 'loading'
  const related = results.products
    .filter(p => p.id !== productId)
    .slice(0, MAX_RELATED)

  return (
    <section className="mt-16 border-t pt-8">
      <h2 className="mb-6 font-display text-2xl font-bold tracking-display text-ink">Related products</h2>
      {status === 'loading' && (
        <ProductGridSkeleton className={GRID} count={MAX_RELATED} label="Loading related products" />
      )}
      {status === 'error' && (
        <Notice tone="danger" title="Couldn't load related products">
          {results.error}. The rest of the page still works.
        </Notice>
      )}
      {status === 'success' && related.length === 0 && (
        <Notice title="No related products">
          There's nothing else in this category right now.
        </Notice>
      )}
      {status === 'success' && related.length > 0 && (
        <ul className={GRID}>
          {related.map(product => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default RelatedProducts
