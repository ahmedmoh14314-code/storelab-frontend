import { Button, Container, Group, Paper, SegmentedControl, Stack, Text, ScrollArea } from '@mantine/core';
import { IconChevronRight, IconReceiptOff } from '@tabler/icons-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import EmptyBlock from '../../components/EmptyBlock';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import PageHeader from '../../components/PageHeader';
import { orders, orderTotal } from '../../data/orders';
import { formatDate, formatPrice } from '../../utils/format';

const FILTERS = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
];

const matches = (order, filter) => {
  if (filter === 'all') return true;
  if (filter === 'active') return ['pending', 'processing', 'shipped'].includes(order.status);
  return order.status === filter;
};

export default function Orders() {
  const [filter, setFilter] = useState('all');
  const visible = orders.filter((o) => matches(o, filter));

  return (
    <Container size="lg" py={{ base: 'xl', md: 48 }}>
      <PageHeader title="My orders" description="Track and review your past purchases." />

      <ScrollArea type="never" mb="lg">
        <SegmentedControl data={FILTERS} value={filter} onChange={setFilter} />
      </ScrollArea>

      {visible.length === 0 ? (
        <EmptyBlock icon={IconReceiptOff} title="No orders here" description="Orders matching this filter will appear here." actionLabel="Shop now" actionTo="/products" />
      ) : (
        <Stack gap="md">
          {visible.map((order) => (
            <Paper key={order.id} withBorder p="lg">
              <Group justify="space-between" gap="md">
                <Group gap="xl">
                  <Stack gap={2}>
                    <Text fz="xs" c="dimmed" tt="uppercase" fw={600}>Order</Text>
                    <Text fw={700}>#{order.id}</Text>
                  </Stack>
                  <Stack gap={2}>
                    <Text fz="xs" c="dimmed" tt="uppercase" fw={600}>Placed on</Text>
                    <Text fw={500}>{formatDate(order.date)}</Text>
                  </Stack>
                  <Stack gap={2}>
                    <Text fz="xs" c="dimmed" tt="uppercase" fw={600}>Total</Text>
                    <Text fw={700}>{formatPrice(orderTotal(order))}</Text>
                  </Stack>
                  <Stack gap={2}>
                    <Text fz="xs" c="dimmed" tt="uppercase" fw={600}>Items</Text>
                    <Text fw={500}>{order.items.reduce((s, i) => s + i.quantity, 0)}</Text>
                  </Stack>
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
