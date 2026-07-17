export function getDiscount(
  price: number,
  specialPrice: number | null
): number | null {
  if (specialPrice == null || specialPrice >= price) {
    return null;
  }

  return Math.round(((price - specialPrice) / price) * 100);
}

export const formatPrice = (price: number) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);

export function isLowStock(stock: number): boolean {
  return stock <= 5;
}