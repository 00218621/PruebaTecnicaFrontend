import { Button } from '@/components/ui/button';
import type { Product } from '@/api/products';
import { useInView } from '@/hooks/useInView';



interface Props {
  product: Product;
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

export function ProductGridItem({ product, onEdit, onDelete }: Props) {
  const { ref, isVisible } = useInView();

  return (
    <div ref={ref}>
      {isVisible && (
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
              Name:  {product.name}
            </p>

            <p className="text-xs text-gray-400 font-mono">
              ID: {product.id}
            </p>

            <p className="text-sm text-gray-500">
              Category: {product.category}
            </p>

            <p className="text-sm text-gray-500">
              Description: {product.description}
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
      )}
    </div>
  );
}
