import { ProductCard } from './components/ProductCard';
import { demoProduct } from './data/demoProduct';

export function App() {
  return (
    <main>
      <h1>CI Quality Gate Demo</h1>
      <ProductCard product={demoProduct} />
    </main>
  );
}
