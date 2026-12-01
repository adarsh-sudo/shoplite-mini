import { useCart } from "../../context/useCart"
import Button from "../ui/Button"
import CartCard from "./CartCard"

function CartList({ products: items = [] }) {

  const { removeFromCart, clearCart } = useCart()
  const handleRemoveFromCart = (product) => {
    removeFromCart(product)
  }

  const handleFullRemoveFromCart = () => {
    clearCart()
  }

  return (
    <div>
      <ul className="divide-y border-y">
        {items.map((product) => (
          <li key={product.id}>
            <CartCard
              product={product}
              onRemove={() => handleRemoveFromCart(product)}
            />
          </li>
        ))}
      </ul>
      <div className="mt-6 flex justify-end">
        <Button
          variant="danger"
          size="md"
          onClick={handleFullRemoveFromCart}
        >
          Remove all from cart
        </Button>
      </div>
    </div>
  )
}

export default CartList
