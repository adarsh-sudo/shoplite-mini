const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

// Always two decimals with thousands separators: $5 -> $5.00, 32999.99 -> $32,999.99
export function formatPrice(amount) {
  return usd.format(amount);
}
