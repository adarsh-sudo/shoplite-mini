import { Link } from "react-router"
import CartList from "../../components/cart/CartList"
import CartSummary from "../../components/cart/CartSummary"
import { buttonClass } from "../../components/ui/buttonStyles"
import { CartIcon } from "../../components/ui/icons"
import { useCart } from "../../context/useCart"

function Cart() {
  const { cartItems, itemCount } = useCart()

  return (
    <div className="page-container py-8">
      <h1 className="font-display text-3xl font-bold tracking-display text-ink">
        Your cart <span className="font-normal text-ink-soft">({itemCount})</span>
      </h1>
      {itemCount === 0 ? (
        <div className="mx-auto max-w-md py-16 text-center">
          <CartIcon className="mx-auto size-12 text-ink-soft" />
          <p className="mt-4 text-xl font-bold text-ink">Your cart is empty</p>
          <p className="mt-2 text-ink-soft">
            Products you add show up here, with a running total.
          </p>
          <Link to="/products" className={buttonClass("primary", "lg", "mt-6")}>
            Browse products
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <CartList products={cartItems}/>
          <CartSummary/>
        </div>
      )}
    </div>
  )
}

export default Cart
