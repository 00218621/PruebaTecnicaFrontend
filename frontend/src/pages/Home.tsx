import { useEffect } from 'react';
import { useProductsStore } from '@/store/products.store';

export default function Home() {
  const { products, fetchProducts, loading, error } =
    useProductsStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">
        Products Test
      </h1>

      {loading && <p>Loading...</p>}

      {error && (
        <p className="text-red-500">
          {error}
        </p>
      )}

      {!loading && !error && products.length === 0 && (
        <p>No products found.</p>
      )}

      {!loading && !error && products.length > 0 && (
        <ul className="space-y-2">
          {products.map((product) => (
            <li key={product.id}>
              {product.name} – ${product.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
