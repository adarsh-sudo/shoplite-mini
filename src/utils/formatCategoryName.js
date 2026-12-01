// The API returns categories as slugs (e.g. "mens-shirts"), so make them readable
export function formatCategoryName(slug) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
