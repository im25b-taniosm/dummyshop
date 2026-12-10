// Macht aus 9.9 den Text «CHF 9.90»
export function formatPrice(price) {
  return `CHF ${price.toFixed(2)}`;
}
