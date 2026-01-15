import { useEffect, useState } from 'react';
import { useProductsStore } from '@/store/products.store';
import { ProductsGrid } from '@/components/products/products-grid';
import { Button } from '@/components/ui/button';
import { ProductForm } from '@/components/products/product-form';
import { toast } from 'sonner';
import { ProductSkeleton } from '@/components/products/product-skeleton';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import type { Product } from '@/api/products';

export default function Home() {
  const {
    products,
    fetchProducts,
    addProduct,
    editProduct,
    removeProduct,
    loading,
    error,
  } = useProductsStore();

  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);
  const [toDelete, setToDelete] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const categories = Array.from(
    new Set(products.map((p) => p.category))
  );
  const [category, setCategory] = useState('all');


  useEffect(() => {
    fetchProducts();
    if (error) {
      toast.error(error);
    }
  }, [fetchProducts, error]);

  const filteredProducts = products.filter((product) => {
    const q = search.toLowerCase();

    const matchesSearch =
      product.id.toLowerCase().includes(q) ||
      product.name.toLowerCase().includes(q) ||
      product.description.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q);

    const matchesCategory =
      category === 'all' || product.category === category;

    return matchesSearch && matchesCategory;
  });



  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto flex flex-col ">
        <div className="flex justify-between items-center" >
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Products
            </h1>
            <p className="text-sm text-gray-500">
              Manage your product catalog
            </p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <input
              type="text"
              placeholder="Search by ID, name, description or category"
              className="w-full max-w-sm border rounded px-3 py-2 text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="border rounded px-3 py-2 text-sm bg-white"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">All categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <DialogTrigger asChild>


              <Button
                onClick={() => setSelected(null)}
              >
                New Product
              </Button>
            </DialogTrigger>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>
                  {selected ? 'Edit Product' : 'New Product'}
                </DialogTitle>
              </DialogHeader>

              <ProductForm
                initialData={selected}
                onSubmit={(data) => {
                  if (selected) {
                    editProduct(selected.id, data);
                    toast.success('Product updated successfully');
                  } else {
                    addProduct(data);
                    toast.success('Product created successfully');
                  }
                  setOpen(false);
                }}
              />
            </DialogContent>
          </Dialog>
        </div>

        {loading && (

          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

            {Array.from({ length: 8 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        )}

        {error && <p className="text-red-500">{error}</p>}

        {!loading && !error && (
          <div className="flex-1 overflow-auto">


            <ProductsGrid
              products={filteredProducts}
              onEdit={(product) => {
                setSelected(product);
                setOpen(true);
              }}
              onDelete={(id) => setToDelete(id)}
            />

          </div>

        )}
        <Dialog open={!!toDelete} onOpenChange={() => setToDelete(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                Confirm deletion
              </DialogTitle>
            </DialogHeader>

            <p className="text-sm text-gray-600">
              Are you sure you want to delete this product?
              This action cannot be undone.
            </p>

            <div className="flex justify-end gap-2 mt-4">
              <Button
                variant="outline"
                onClick={() => setToDelete(null)}
              >
                Cancel
              </Button>
              <Button className="bg-red-600 text-white hover:bg-red-700"
                variant="destructive"
                onClick={() => {
                  if (toDelete) removeProduct(toDelete);
                  toast.success('Product deleted successfully');
                  setToDelete(null);
                }}
              >
                Delete
              </Button>
            </div>
          </DialogContent>
        </Dialog>

      </div>
    </div>
  );
}
