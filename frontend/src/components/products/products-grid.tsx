import type { Product } from '@/api/products';
import { ProductGridItem } from './product-grid-item';

interface Props {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

export function ProductsGrid({ products, onEdit, onDelete }: Props) {
  return (
    <div className="grid gap-6
      grid-cols-1
      sm:grid-cols-2
      md:grid-cols-3
      lg:grid-cols-4"
    >
      {products.map((product) => (
        <ProductGridItem
          key={product.id}
          product={product}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
