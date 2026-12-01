import { createContext } from "react";

// null default so useCart() can detect a missing CartProvider
const CartContext = createContext(null);

export default CartContext;
