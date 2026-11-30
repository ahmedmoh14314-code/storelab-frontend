const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const date = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' });

export const formatPrice = (value) => currency.format(Number(value) || 0);
export const formatDate = (value) => date.format(new Date(value));

export const SHIPPING_FEE = 5;
export const FREE_SHIPPING_FROM = 100;
export const shippingFor = (subtotal) =>
  subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
