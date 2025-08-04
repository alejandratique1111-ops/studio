import { ProductCard } from '@/components/ProductCard';
import { products } from '@/lib/products';
import type { Product } from '@/lib/types';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="font-headline text-4xl font-bold tracking-tight text-center mb-2">
        Your One-Stop Cleaning Shop
      </h1>
      <p className="text-center text-muted-foreground mb-12 text-lg">
        High-quality products for a sparkling clean home and office.
      </p>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product: Product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
