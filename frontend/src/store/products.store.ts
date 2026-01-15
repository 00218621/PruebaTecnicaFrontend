import { create } from 'zustand';
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '@/api/products';
import type { Product } from '@/api/products';

interface ProductsState {
  products: Product[];
  loading: boolean;
  error: string | null;

  fetchProducts: () => Promise<void>;
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  editProduct: (id: string, product: Partial<Product>) => Promise<void>;
  removeProduct: (id: string) => Promise<void>;
}

export const useProductsStore = create<ProductsState>((set) => ({
  products: [],
  loading: false,
  error: null,

fetchProducts: async () => {
  set({ loading: true, error: null });
  try {
    const products = await getProducts();
    // artificial delay for better loading perception
    await new Promise((resolve) => setTimeout(resolve, 1000));

    set({ products });
    } catch {
      set({ error: 'Failed to load products' });
    } finally {
      set({ loading: false });
    }
  },


  addProduct: async (product) => {
    set({ loading: true, error: null });
    try {
      const newProduct = await createProduct(product);
      set((state) => ({
        products: [...state.products, newProduct],
      }));
    } catch (err) {
      set({ error: 'Failed to create product' });
    } finally {
      set({ loading: false });
    }
  },

  editProduct: async (id, product) => {
    set({ loading: true, error: null });
    try {
      const updated = await updateProduct(id, product);
      set((state) => ({
        products: state.products.map((p) =>
          p.id === id ? updated : p
        ),
      }));
    } catch (err) {
      set({ error: 'Failed to update product' });
    } finally {
      set({ loading: false });
    }
  },

  removeProduct: async (id) => {
    set({ loading: true, error: null });
    try {
      await deleteProduct(id);
      set((state) => ({
        products: state.products.filter((p) => p.id !== id),
      }));
    } catch (err) {
      set({ error: 'Failed to delete product' });
    } finally {
      set({ loading: false });
    }
  },
}));
