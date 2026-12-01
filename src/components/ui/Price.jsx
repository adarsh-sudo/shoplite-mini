import { formatPrice } from "../../utils/formatPrice";

// "$1,299.99" -> symbol "$", whole "1,299", cents "99"
const PARTS = /^(\D*)([\d,]+)\.(\d+)$/;

// Dollars big, cents raised: the way shelf tags and flyers print a price.
// Size comes from the parent's text size (everything here is in em), and
// screen readers get the plain "$1,299.99" rather than three fragments.
function Price({ value, className = "" }) {
  const full = formatPrice(value);
  const parts = full.match(PARTS);

  if (!parts) return <span className={className}>{full}</span>;
  const [, symbol, whole, cents] = parts;

  return (
    <span className={className}>
      <span className="sr-only">{full}</span>
      <span
        aria-hidden="true"
        className="inline-flex items-start font-display font-bold leading-none tracking-display tabular-nums"
      >
        <span className="mt-[0.12em] mr-[0.06em] text-[0.55em]">{symbol}</span>
        <span>{whole}</span>
        <span className="mt-[0.12em] ml-[0.06em] text-[0.55em]">{cents}</span>
      </span>
    </span>
  );
}

export default Price;
