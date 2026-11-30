import { useState } from 'react';
import { Button, Container, Group, Paper, ScrollArea, SegmentedControl, Skeleton, Stack, Text } from '@mantine/core';
import { IconChevronRight, IconReceiptOff } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

import EmptyBlock from '../../components/EmptyBlock';
import ErrorState from '../../components/ErrorState';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import PageHeader from '../../components/PageHeader';
import { useApi } from '../../hooks/useApi';
import { getMyOrders, itemCount } from '../../services/orders';
import { formatDate, formatPrice } from '../../utils/format';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'delivered', label: 'Delivered' },
];

const matches = (order, filter) => {
  if (filter === 'all') return true;
  if (filter === 'active') return order.status !== 'delivered';
  return order.status === filter;
};

function Field({ label, children }) {
  return (
    <Stack gap={2}>
      <Text fz="xs" c="dimmed" tt="uppercase" fw={600}>{label}</Text>
      {children}
    </Stack>
  );
}

export default function Orders() {
  const { data: orders, loading, error, reload } = useApi(getMyOrders);
  const [filter, setFilter] = useState('all');
  const visible = (orders ?? []).filter((o) => matches(o, filter));

  return (
    <Container size="lg" py={{ base: 'xl', md: 48 }}>
      <PageHeader title="My orders" description="Track and review your purchases." />

      <ScrollArea type="never" mb="lg">
        <SegmentedControl data={FILTERS} value={filter} onChange={setFilter} />
      </ScrollArea>

      {error ? (
        <ErrorState error={error} onRetry={reload} title="Could not load your orders" />
      ) : loading ? (
        <Stack gap="md">{[1, 2, 3].map((i) => <Skeleton key={i} h={90} radius="lg" />)}</Stack>
      ) : visible.length === 0 ? (
        <EmptyBlock
          icon={IconReceiptOff}
          title={orders.length === 0 ? 'No orders yet' : 'No orders here'}
          description={orders.length === 0 ? 'When you place an order, it will show up here.' : 'No orders match this filter.'}
          actionLabel="Shop now"
          actionTo="/products"
        />
      ) : (
        <Stack gap="md">
          {visible.map((order) => (
            <Paper key={order.id} withBorder p="lg">
              <Group justify="space-between" gap="md">
                <Group gap="xl">
                  <Field label="Order"><Text fw={700}>#{order.id}</Text></Field>
                  <Field label="Placed on"><Text fw={500}>{formatDate(order.date)}</Text></Field>
                  <Field label="Total"><Text fw={700}>{formatPrice(order.total)}</Text></Field>
                  <Field label="Items"><Text fw={500}>{itemCount(order)}</Text></Field>
                </Group>
                <Group gap="md">
                  <OrderStatusBadge status={order.status} />
                  <Button component={Link} to={`/orders/${order.id}`} variant="light" rightSection={<IconChevronRight size={16} />}>
                    Details
                  </Button>
                </Group>
              </Group>
            </Paper>
          ))}
        </Stack>
      )}
    </Container>
  );
}
