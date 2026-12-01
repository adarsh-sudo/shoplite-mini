import { useCart } from "../../context/useCart"
import Price from "../ui/Price"

function CartSummary() {
  const { itemCount, subtotal } = useCart()

  return (
    <aside aria-label="Order summary" className="rounded-lg border bg-surface p-6 lg:sticky lg:top-24">
      <dl>
        <div className="flex items-baseline justify-between text-ink-soft">
          <dt>Items</dt>
          <dd className="tabular-nums">{itemCount}</dd>
        </div>
        <div className="mt-4 flex items-center justify-between gap-4 border-t pt-4">
          <dt className="font-bold text-ink">Subtotal</dt>
          <dd>
            <Price
              value={subtotal}
              className="inline-block rounded-md bg-accent px-3 py-2 text-2xl text-on-accent"
            />
          </dd>
        </div>
      </dl>
    </aside>
  )
}

export default CartSummary
