import { Badge } from '@mantine/core';

export const LOW_STOCK = 5;

export default function StockBadge({ stock, size = 'sm' }) {
  if (stock === 0) return <Badge color="red" variant="light" size={size}>Out of stock</Badge>;
  if (stock <= LOW_STOCK) return <Badge color="orange" variant="light" size={size}>Only {stock} left</Badge>;
  return <Badge color="teal" variant="light" size={size}>In stock</Badge>;
}
