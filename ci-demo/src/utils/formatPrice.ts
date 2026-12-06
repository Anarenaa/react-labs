export interface Product {
  id: number;
  title: string;
  price: number;
  discountPercent?: number;
}

export function calculateFinalPrice(product: Product): number {
  const discount = product.discountPercent ?? 0;
  return product.price - (product.price * discount) / 100;
}
