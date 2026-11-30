// Static sample data for UI display only.

export const ORDER_STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

export const orders = [
  {
    id: 1048, customer: 'Sara Ahmed', email: 'sara@example.com', date: '2026-11-28', status: 'pending',
    shipping: { name: 'Sara Ahmed', phone: '+1 555 0101', address: '12 Oak Street', city: 'Springfield', postalCode: '12345' },
    items: [
      { productId: 1, name: 'Aurora Wireless Headphones', price: 149, quantity: 1 },
      { productId: 5, name: 'Horizon Sunglasses', price: 59, quantity: 2 },
    ],
  },
  {
    id: 1047, customer: 'Omar Khalil', email: 'omar@example.com', date: '2026-11-26', status: 'processing',
    shipping: { name: 'Omar Khalil', phone: '+1 555 0102', address: '44 Pine Avenue', city: 'Riverside', postalCode: '54321' },
    items: [{ productId: 7, name: 'Studio Laptop 14"', price: 1199, quantity: 1 }],
  },
  {
    id: 1046, customer: 'Lina Haddad', email: 'lina@example.com', date: '2026-11-22', status: 'shipped',
    shipping: { name: 'Lina Haddad', phone: '+1 555 0103', address: '8 Maple Road', city: 'Lakeside', postalCode: '67890' },
    items: [
      { productId: 3, name: 'Velocity Running Sneakers', price: 99, quantity: 1 },
      { productId: 10, name: 'Urban Commuter Backpack', price: 79, quantity: 1 },
    ],
  },
  {
    id: 1045, customer: 'Yousef Nasser', email: 'yousef@example.com', date: '2026-11-15', status: 'delivered',
    shipping: { name: 'Yousef Nasser', phone: '+1 555 0104', address: '3 Cedar Lane', city: 'Hillview', postalCode: '13579' },
    items: [{ productId: 6, name: 'Pulse Smartwatch', price: 199, quantity: 1 }],
  },
  {
    id: 1044, customer: 'Maya Saleh', email: 'maya@example.com', date: '2026-11-09', status: 'cancelled',
    shipping: { name: 'Maya Saleh', phone: '+1 555 0105', address: '91 Birch Blvd', city: 'Fairview', postalCode: '24680' },
    items: [{ productId: 9, name: 'Daily Care Skincare Set', price: 45, quantity: 3 }],
  },
];

export const orderTotal = (order) =>
  order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export const getOrder = (id) => orders.find((o) => o.id === Number(id));
