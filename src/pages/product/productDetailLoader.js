import { getProductById } from "../../api/product"

// Resolves to the product, or null when it doesn't exist. Network errors
// are thrown and end up in the route's errorElement. request.signal aborts
// the fetch if the user navigates away before it finishes.
export function productDetailLoader({ params, request }) {
  return getProductById(params.productId, request.signal)
}
