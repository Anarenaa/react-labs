import { calculateFinalPrice } from '../utils/formatPrice';
import type { Product } from '../types/Product';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const finalPrice = calculateFinalPrice(product);

  return (
    <article>
      <h2>{product.title}</h2>
      <p>Ціна: {finalPrice} грн</p>
    </article>
  );
}
