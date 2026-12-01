import { useEffect, useId, useState } from "react"
import { getCategoryList } from "../../api/product"
import { useDebounce } from "../../hooks/useDebounce"
import { formatCategoryName } from "../../utils/formatCategoryName"

const SORT_OPTIONS = [
  { value: "", label: "Default" },
  { value: "name-asc", label: "Name A-Z" },
  { value: "name-desc", label: "Name Z-A" },
  { value: "price-asc", label: "Price low-high" },
  { value: "price-desc", label: "Price high-low" },
]

function ProductFilters({ q = "", category = "", sort = "", onChange }) {
  const searchId = useId()
  const categoryId = useId()
  const sortId = useId()

  const [text, setText] = useState(q)
  const debouncedText = useDebounce(text)
  const [categories, setCategories] = useState([])

  // Push the debounced search text to the URL once typing pauses
  useEffect(() => {
    if (debouncedText !== q) onChange({ q: debouncedText })
    // Only react to the debounced value; q/onChange changes must not re-fire it
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedText])

  useEffect(() => {
    let ignore = false
    // The shared request ignores abort signals, so guard with a flag instead.
    // On failure the category dropdown just stays at "All categories".
    getCategoryList()
      .then(list => { if (!ignore) setCategories(list) })
      .catch(() => {})
    return () => { ignore = true }
  }, [])

  const fieldClass =
    "min-h-11 w-full rounded-sm border border-line-strong bg-surface px-3 text-base text-ink " +
    "placeholder:text-ink-soft transition-colors duration-120 ease-out hover:border-ink-soft focus-visible:border-brand"

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
      <div className="col-span-2 flex flex-col gap-1 sm:col-span-1">
        <label htmlFor={searchId} className="text-sm font-medium text-ink">Search</label>
        <input
          id={searchId}
          type="search"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Search products"
          className={fieldClass}
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={categoryId} className="text-sm font-medium text-ink">Category</label>
        <select
          id={categoryId}
          value={category}
          onChange={(e) => onChange({ category: e.target.value })}
          className={fieldClass}
        >
          <option value="">All categories</option>
          {categories.map(c => (
            <option key={c} value={c}>{formatCategoryName(c)}</option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor={sortId} className="text-sm font-medium text-ink">Sort by</label>
        <select
          id={sortId}
          value={sort}
          onChange={(e) => onChange({ sort: e.target.value })}
          className={fieldClass}
        >
          {SORT_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default ProductFilters
