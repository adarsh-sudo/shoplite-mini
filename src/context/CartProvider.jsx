import { useEffect, useReducer } from "react";
import CartContext from "./CartContext";

function loadCart() {
    try {
        const saved = JSON.parse(localStorage.getItem("cart"));
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

function cartReducer(cart, action) {
    switch (action.type) {
        case "add":
            return cart.some((item) => item.id === action.product.id)
                ? cart
                : [...cart, action.product];
        case "remove":
            return cart.filter((item) => item.id !== action.product.id);
        case "clear":
            return [];
        default:
            throw new Error(`Unknown cart action: ${action.type}`);
    }
}

export function CartProvider({ children }) {
    // Lazy init: loadCart runs once on mount, not on every render
    const [cart, dispatch] = useReducer(cartReducer, [], loadCart);

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product) => dispatch({ type: "add", product });
    const removeFromCart = (product) => dispatch({ type: "remove", product });
    const clearCart = () => dispatch({ type: "clear" });

    // Derived from the cart on each render, never stored, so they can't go stale.
    // Summed in cents because float prices drift (0.1 + 0.2 !== 0.3).
    const itemCount = cart.length;
    const subtotal =
        cart.reduce((sum, item) => sum + Math.round(item.price * 100), 0) / 100;

    const cartContextValue = {
        cartItems: cart,
        itemCount,
        subtotal,
        addToCart,
        removeFromCart,
        clearCart,
    };

    return (
        <CartContext.Provider value={cartContextValue}>
            {children}
        </CartContext.Provider>
    );
}
