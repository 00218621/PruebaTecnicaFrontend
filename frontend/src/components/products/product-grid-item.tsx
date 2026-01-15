import { Button } from '@/components/ui/button';
import type { Product } from '@/api/products';

interface Props {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

export function ProductGridItem({ product, onEdit, onDelete }: Props) {
  return (
    <div className="bg-white rounded-lg border hover:shadow transition">
      <div>
        <img
          src={product.image}
          alt={product.name}
          className="object-contain h-full p-4"
        />
      </div>

      <div className="p-4 space-y-2">
        <p className="font-bold text-sm text-gray-900">
          {product.name}
        </p>

        <p className="text-sm text-gray-500">
          {product.category}
        </p>

        <p className="text-lg font-bold text-red-600">
          ${product.price}
        </p>

        <div className="flex gap-2 pt-2">
          <Button
            className="flex-1 bg-white text-gray-900 border  hover:bg-gray-50"
            onClick={() => onEdit(product)}
          >
            Edit
          </Button>

          <Button
            
            className="flex-1 bg-red-600 text-white hover:bg-red-700"
            onClick={() => onDelete(product.id)}
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}
