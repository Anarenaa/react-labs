import type { Product } from '../utils/formatPrice';

export const demoProduct: Product = {
  id: 1,
  title: 'Навушники',
  price: '1200', // intentional type error
  discountPercent: 10,
};
