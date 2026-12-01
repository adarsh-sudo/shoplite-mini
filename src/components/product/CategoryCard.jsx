import { Link } from "react-router";
import { formatCategoryName } from "../../utils/formatCategoryName";

function CategoryCard({ category, selected = false }) {
  return (
    <Link
      to={`/category-list/${category}`}
      aria-current={selected ? "true" : undefined}
      className={`inline-flex min-h-10 items-center rounded-full border px-4 text-sm font-medium transition-colors duration-120 ease-out pointer-coarse:min-h-11 ${
        selected
          ? "border-brand bg-brand text-on-brand hover:bg-brand-hover"
          : "border-line-strong bg-surface text-ink hover:bg-support"
      }`}
    >
      {formatCategoryName(category)}
    </Link>
  );
}

export default CategoryCard;
