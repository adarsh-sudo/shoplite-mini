import { useState, useEffect } from "react"
import { getCategoryList } from "../../api/product"
import { useParams } from "react-router"
import CategoryCard from "../../components/product/CategoryCard"
import CategoryProducts from "../../components/product/CategoryProducts"
import Notice from "../../components/ui/Notice"
import { ChipsSkeleton } from "../../components/ui/Skeleton"

function Category() {
  const { categoryName } = useParams()
  // status: 'loading' | 'error' | 'empty' | 'success'
  const [state, setState] = useState({ status: 'loading', categories: [], error: null })

  useEffect(() => {
    const controller = new AbortController()

    getCategoryList()
      .then(categories => {
        if (controller.signal.aborted) return
        setState({
          status: categories.length === 0 ? 'empty' : 'success',
          categories,
          error: null,
        })
      })
      .catch(err => {
        if (controller.signal.aborted) return
        setState({ status: 'error', categories: [], error: err.message })
      })

    return () => controller.abort()
  }, [])

  const { status, categories, error } = state

  if (status === 'loading') {
    return (
      <div className="page-container py-8">
        <ChipsSkeleton />
      </div>
    )
  }
  if (status === 'error') {
    return (
      <div className="page-container py-8">
        <Notice tone="danger" title="Couldn't load categories">
          {error}. Check your connection and refresh the page.
        </Notice>
      </div>
    )
  }
  if (status === 'empty') {
    return (
      <div className="page-container py-8">
        <Notice title="No categories found">
          The store has no categories yet.
        </Notice>
      </div>
    )
  }


  return (
    <div className="page-container py-8">
      <h1 className="mb-4 font-display text-3xl font-bold tracking-display text-ink">Categories</h1>
      <div className="flex flex-wrap gap-2">
        {categories.map(category => (
          <CategoryCard
            key={category}
            category={category}
            selected={category === categoryName}
          />
        ))}
      </div>
      <hr className="my-8 border-line" />
      {categoryName
        ? <CategoryProducts category={categoryName} />
        : <p className="text-ink-soft">Select a category to see its products.</p>}
    </div>
  )
}

export default Category
