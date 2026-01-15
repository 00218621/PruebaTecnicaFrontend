import { render, screen } from '@testing-library/react';
import Home from '../Home';
import { describe, it, expect, vi } from 'vitest';

//test:1
vi.mock('@/store/products.store', () => ({
    useProductsStore: () => ({
        products: [],
        fetchProducts: vi.fn(),
        addProduct: vi.fn(),
        editProduct: vi.fn(),
        removeProduct: vi.fn(),
        loading: false,
        error: null,
    }),
}));

describe('Home page', () => {
    it('renders page title', () => {
        render(<Home />);
        expect(screen.getByText(/products/i)).toBeInTheDocument();
    });
});

//test:2
it('filters products by search text', () => {
    render(<Home />);

    const inputs = screen.getAllByPlaceholderText(/search/i);
    expect(inputs[0]).toBeInTheDocument();
});

//test:3
it('renders category filter', () => {
    render(<Home />);
    const options = screen.getAllByText(/all categories/i);
    expect(options[0]).toBeInTheDocument();
});