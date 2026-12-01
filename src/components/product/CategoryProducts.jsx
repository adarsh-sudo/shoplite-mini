import { useEffect, useState } from "react";
import { getProductsByCategory } from "../../api/product";
import { formatCategoryName } from "../../utils/formatCategoryName";
import ProductCard from "./ProductCard";
import Notice from "../ui/Notice";
import { ProductGridSkeleton } from "../ui/Skeleton";

const PAGE_SIZE = 9;

// Shared by the real grid and its loading skeleton so nothing jumps
const GRID = "grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3";

const pageButton =
  "inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm border px-3 font-medium transition-colors duration-120 ease-out disabled:cursor-not-allowed disabled:border-line disabled:bg-sunken disabled:text-ink-soft";

function CategoryProducts({ category }) {
  const [results, setResults] = useState({ category, status: 'loading', products: [], error: null });
  const [pageState, setPageState] = useState({ category, page: 1 });

  useEffect(() => {
    const controller = new AbortController();
    getProductsByCategory(category, controller.signal)
    .then((products) => {
      if (controller.signal.aborted) return;
      setResults({ category, status: products.length === 0 ? 'empty' : 'success', products, error: null });
    })
    .catch((err) => {
      if (controller.signal.aborted) return;
      setResults({ category, status: 'error', products: [], error: err.message });
    });
    return () => controller.abort();
  }, [category]);

  // Results for a previously selected category count as still loading
  const { products, error } = results;
  const status = results.category === category ? results.status : 'loading';

  // The page is remembered per category, so switching category starts at page 1
  const page = pageState.category === category ? pageState.page : 1;
  const totalPages = Math.ceil(products.length / PAGE_SIZE);
  const visibleProducts = products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const goToPage = (p) => setPageState({ category, page: p });

  return (
    <div>
      <h2 className="mb-6 font-display text-2xl font-bold tracking-display text-ink">
        Products in category: {formatCategoryName(category)}
      </h2>
      {status === 'loading' && <ProductGridSkeleton className={GRID} count={9} />}
      {status === 'error' && (
        <Notice tone="danger" title="Couldn't load products">
          {error}. Check your connection and refresh the page.
        </Notice>
      )}
      {status === 'empty' && (
        <Notice title="No products found">
          This category has nothing in it right now. Pick another one above.
        </Notice>
      )}
      {status !== 'loading' && (
        <ul className={GRID}>
          {visibleProducts.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
      {status === 'success' && totalPages > 1 && (
        <nav aria-label="Pagination" className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => goToPage(page - 1)}
            disabled={page === 1}
            className={`${pageButton} border-line-strong bg-surface text-ink hover:bg-support`}
          >
            Previous
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => goToPage(p)}
              aria-current={p === page ? "page" : undefined}
              className={`${pageButton} ${
                p === page
                  ? "border-brand bg-brand text-on-brand"
                  : "border-line-strong bg-surface text-ink hover:bg-support"
              }`}
            >
              {p}
            </button>
          ))}
          <button
            onClick={() => goToPage(page + 1)}
            disabled={page === totalPages}
            className={`${pageButton} border-line-strong bg-surface text-ink hover:bg-support`}
          >
            Next
          </button>
        </nav>
      )}
    </div>
  )
}

export default CategoryProducts
