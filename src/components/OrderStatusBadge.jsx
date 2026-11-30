import { Badge } from '@mantine/core';

const COLORS = {
  pending: 'yellow',
  processing: 'blue',
  shipped: 'indigo',
  delivered: 'teal',
  cancelled: 'red',
};

export default function OrderStatusBadge({ status, size = 'md' }) {
  return (
    <Badge color={COLORS[status] ?? 'gray'} variant="light" size={size} tt="capitalize">
      {status}
    </Badge>
  );
}
