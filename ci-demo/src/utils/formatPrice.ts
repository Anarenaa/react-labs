import type { Product } from '../types/Product';

export function calculateFinalPrice(product: Product): number {
  const discount = product.discountPercent ?? 0;
  return product.price - (product.price * discount) / 100;
}
