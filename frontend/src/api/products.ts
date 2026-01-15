import http from './http';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

export const getProducts = async (): Promise<Product[]> => {
  const { data } = await http.get('/api/products');
  return data;
};

export const createProduct = async (
  payload: Omit<Product, 'id'>
): Promise<Product> => {
  const { data } = await http.post('/api/products', payload);
  return data;
};

export const updateProduct = async (
  id: string,
  payload: Partial<Product>
): Promise<Product> => {
  const { data } = await http.put(`/api/products/${id}`, payload);
  return data;
};

export const deleteProduct = async (id: string): Promise<void> => {
  await http.delete(`/api/products/${id}`);
};
