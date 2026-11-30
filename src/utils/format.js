const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const date = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' });

export const formatPrice = (value) => currency.format(Number(value) || 0);
export const formatDate = (value) => (value ? date.format(new Date(value)) : '—');
export const plural = (n, word) => `${n} ${n === 1 ? word : `${word}s`}`;
