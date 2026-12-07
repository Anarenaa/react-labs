import type { Product } from '../types/Product';

export const demoProduct: Product = {
  id: 1,
  title: 'Навушники',
  price: '1200', // intentional type error
  discountPercent: 10,
};
