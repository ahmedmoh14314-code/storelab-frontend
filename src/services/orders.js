import { apiRequest } from './api';
import { normalizeProduct } from './catalog';

// Cart -------------------------------------------------------------
const normalizeCartItem = (i) => ({ id: i.id, quantity: i.quantity, product: normalizeProduct(i.product) });

export const getCart = async () => (await apiRequest('/cart')).data.items.map(normalizeCartItem);

export const addCartItem = (productId, quantity) =>
  apiRequest('/cart/items', { method: 'POST', body: { product_id: productId, quantity } });

export const updateCartItem = (itemId, quantity) =>
  apiRequest(`/cart/items/${itemId}`, { method: 'PATCH', body: { quantity } });

export const removeCartItem = (itemId) => apiRequest(`/cart/items/${itemId}`, { method: 'DELETE' });

// Orders -----------------------------------------------------------
export const ORDER_FLOW = ['pending', 'processing', 'shipped', 'delivered'];
export const nextStatus = (status) => ORDER_FLOW[ORDER_FLOW.indexOf(status) + 1] ?? null;

export const normalizeOrder = (o) => ({
  id: o.id,
  status: o.status,
  total: Number(o.total_amount),
  date: o.created_at,
  shipping: { name: o.shipping_name, phone: o.shipping_phone, address: o.shipping_address },
  customer: o.user ? { name: o.user.name, email: o.user.email } : null,
  items: (o.items ?? []).map((i) => ({
    id: i.id,
    quantity: i.quantity,
    unitPrice: Number(i.unit_price),
    product: i.product ? normalizeProduct(i.product) : { id: i.product_id, name: 'Deleted product', image: null },
  })),
});

export const itemCount = (order) => order.items.reduce((sum, i) => sum + i.quantity, 0);

export const checkout = async (shipping) =>
  normalizeOrder((await apiRequest('/checkout', { method: 'POST', body: shipping })).data);

export const getMyOrders = async () => (await apiRequest('/orders')).data.map(normalizeOrder);
export const getMyOrder = async (id) => normalizeOrder((await apiRequest(`/orders/${id}`)).data);

// Admin
export const getAdminOrders = async (page = 1) => {
  const res = await apiRequest(`/admin/orders?page=${page}`);
  return { orders: res.data.map(normalizeOrder), page: res.current_page, lastPage: res.last_page, total: res.total };
};

export const getAllAdminOrders = async () => {
  const first = await getAdminOrders(1);
  const rest = await Promise.all(
    Array.from({ length: first.lastPage - 1 }, (_, i) => getAdminOrders(i + 2)),
  );
  return [first, ...rest].flatMap((p) => p.orders);
};

export const updateOrderStatus = async (id, status) =>
  (await apiRequest(`/admin/orders/${id}/status`, { method: 'PATCH', body: { status } })).data;
