// Loading placeholders that match the real layout, so nothing jumps when
// the data arrives. The pulse is switched off by prefers-reduced-motion.
const block = "animate-pulse rounded-sm bg-sunken";

function ProductTileSkeleton() {
  return (
    <div>
      <div className={`${block} aspect-square rounded-md`} />
      <div className={`${block} mt-3 h-5 w-4/5`} />
      <div className={`${block} mt-2 h-6 w-1/3`} />
    </div>
  );
}

// className must carry the same grid columns as the real list
export function ProductGridSkeleton({ className = "", count = 8, label = "Loading products" }) {
  return (
    <div role="status" className={className}>
      <span className="sr-only">{label}</span>
      {Array.from({ length: count }, (_, i) => (
        <ProductTileSkeleton key={i} />
      ))}
    </div>
  );
}

export function ChipsSkeleton({ count = 12, label = "Loading categories" }) {
  const widths = ["w-24", "w-32", "w-20", "w-28"];
  return (
    <div role="status" className="flex flex-wrap gap-2">
      <span className="sr-only">{label}</span>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className={`${block} h-10 rounded-full ${widths[i % widths.length]}`} />
      ))}
    </div>
  );
}

export function ProductDetailSkeleton() {
  return (
    <div role="status" className="page-container py-8">
      <span className="sr-only">Loading product</span>
      <div className={`${block} h-6 w-36`} />
      <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className={`${block} aspect-square rounded-lg`} />
        <div>
          <div className={`${block} h-10 w-4/5`} />
          <div className={`${block} mt-4 h-12 w-40`} />
          <div className={`${block} mt-6 h-5 w-32`} />
          <div className={`${block} mt-6 h-12 w-48 rounded-md`} />
        </div>
      </div>
    </div>
  );
}
