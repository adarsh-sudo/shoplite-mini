import { Link, useLoaderData, useRouteError } from "react-router"
import ProductDetailCard from "../../components/product/ProductDetailCard"
import ProductGallery from "../../components/product/ProductGallery"
import RelatedProducts from "../../components/product/RelatedProducts"
import Notice from "../../components/ui/Notice"
import { ProductDetailSkeleton } from "../../components/ui/Skeleton"
import { ChevronLeftIcon } from "../../components/ui/icons"

const backLinkClass =
  "inline-flex min-h-11 items-center gap-1 rounded-sm font-medium text-brand hover:text-brand-hover hover:underline underline-offset-4"

// Shown while the loader runs on the very first page load
export function ProductDetailFallback() {
  return <ProductDetailSkeleton />
}

// Shown when the loader throws (network error, non-404 failure)
export function ProductDetailError() {
  const error = useRouteError()
  return (
    <div className="page-container py-8">
      <Notice tone="danger" title="Couldn't load this product">
        {error?.message ?? "Unknown error"}. Check your connection and refresh the page.
      </Notice>
    </div>
  )
}

function ProductDetail() {
  const product = useLoaderData()

  if (!product) {
    return (
      <div className="page-container py-8">
        <Notice title="Product not found">
          It may have been removed, or the link is wrong.
        </Notice>
        <Link to="/products" className={`${backLinkClass} mt-4`}>
          <ChevronLeftIcon />
          Back to products
        </Link>
      </div>
    )
  }

  return (
    <div className="page-container py-8">
      <Link to="/products" className={backLinkClass}>
        <ChevronLeftIcon />
        Back to products
      </Link>
      <div className="mt-4 grid grid-cols-1 gap-8 md:grid-cols-2">
        <ProductGallery key={product.id} images={product.image} name={product.name} />
        <ProductDetailCard product={product} />
      </div>
      <RelatedProducts category={product.category} productId={product.id} />
    </div>
  )
}

export default ProductDetail
