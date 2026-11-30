import { apiRequest } from './api';

// API → UI shapes
export const normalizeCategory = (c) => ({ id: c.id, name: c.name });

export const normalizeProduct = (p) => ({
  id: p.id,
  name: p.name,
  description: p.description ?? '',
  price: Number(p.price),
  stock: Number(p.stock_quantity ?? 0),
  isActive: Boolean(p.is_active ?? true),
  image: p.image_url ?? null,
  categories: (p.categories ?? []).map(normalizeCategory),
});

// Builds the multipart body for create/update (supports an optional image file).
const productForm = ({ name, description, price, stock, isActive, image }) => {
  const form = new FormData();
  form.append('name', name);
  form.append('description', description ?? '');
  form.append('price', String(price));
  form.append('stock_quantity', String(stock));
  form.append('is_active', isActive ? '1' : '0');
  if (image instanceof File) form.append('image', image);
  return form;
};

// Products
export const getProducts = async () => (await apiRequest('/products')).data.map(normalizeProduct);
export const getProduct = async (id) => normalizeProduct((await apiRequest(`/products/${id}`)).data);

export const createProduct = async (values) =>
  normalizeProduct((await apiRequest('/products', { method: 'POST', body: productForm(values) })).data);

// PHP can't read multipart PATCH bodies, so send POST with Laravel's _method override.
export const updateProduct = async (id, values) => {
  const form = productForm(values);
  form.append('_method', 'PATCH');
  return normalizeProduct((await apiRequest(`/products/${id}`, { method: 'POST', body: form })).data);
};

export const syncProductCategories = async (id, categoryIds) =>
  normalizeProduct(
    (await apiRequest(`/products/${id}/categories`, { method: 'PUT', body: { category_ids: categoryIds } })).data,
  );

// Categories
export const getCategories = async () => (await apiRequest('/categories')).data.map(normalizeCategory);

export const createCategory = async (name) =>
  normalizeCategory((await apiRequest('/categories', { method: 'POST', body: { name } })).data);
