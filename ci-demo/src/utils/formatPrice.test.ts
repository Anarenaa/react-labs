import { describe, expect, it } from 'vitest';
import { calculateFinalPrice } from './formatPrice';

describe('calculateFinalPrice', () => {
  it('returns original price when no discount is provided', () => {
    expect(calculateFinalPrice({ id: 1, title: 'Книга', price: 500 })).toBe(500);
  });

  it('applies percentage discount correctly', () => {
    expect(
      calculateFinalPrice({
        id: 2,
        title: 'Навушники',
        price: 1200,
        discountPercent: 25,
      }),
    ).toBe(900);
  });
});
