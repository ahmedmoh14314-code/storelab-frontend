import { useState } from 'react';
import {
  ActionIcon, Button, Divider, Drawer, Group, Pagination, Paper, Skeleton, Stack, Table, Text, Tooltip,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { IconArrowRight, IconEye } from '@tabler/icons-react';

import ErrorState from '../../components/ErrorState';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import OrderSummary from '../../components/OrderSummary';
import PageHeader from '../../components/PageHeader';
import { useApi } from '../../hooks/useApi';
import { getAdminOrders, itemCount, nextStatus, updateOrderStatus } from '../../services/orders';
import { formatDate, formatPrice } from '../../utils/format';


// The API only allows moving an order one step forward: pending → processing → shipped → delivered.
function AdvanceButton({ order, onDone, size = 'xs', fullWidth = false }) {
  const [saving, setSaving] = useState(false);
  const next = nextStatus(order.status);
  if (!next) return null;

  const handleClick = async () => {
    setSaving(true);
    try {
      await updateOrderStatus(order.id, next);
      notifications.show({ color: 'teal', title: `Order #${order.id}`, message: `Marked as ${next}` });
      onDone();
    } catch (error) {
      notifications.show({ color: 'red', title: 'Could not update status', message: error.message });
      onDone();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Button size={size} variant="light" fullWidth={fullWidth} loading={saving} onClick={handleClick} rightSection={<IconArrowRight size={14} />}>
      Mark {next}
    </Button>
  );
}

function OrderDrawer({ order, onClose, onChanged }) {
  return (
    <Drawer opened={Boolean(order)} onClose={onClose} position="right" size="md" title={<Text fw={700}>Order #{order?.id}</Text>}>
      {order && (
        <Stack gap="lg">
          <Group justify="space-between">
            <Text c="dimmed" fz="sm">{formatDate(order.date)}</Text>
            <OrderStatusBadge status={order.status} />
          </Group>
          <Paper withBorder p="md">
            <Text fw={700} mb={4}>Customer</Text>
            <Text fz="sm">{order.customer?.name ?? '—'}</Text>
            <Text fz="sm" c="dimmed">{order.customer?.email}</Text>
            <Divider my="sm" />
            <Text fw={700} mb={4}>Ship to</Text>
            <Text fz="sm">{order.shipping.name} · {order.shipping.phone}</Text>
            <Text fz="sm" c="dimmed">{order.shipping.address}</Text>
          </Paper>
          <Stack gap="xs">
            <Text fw={700}>Items</Text>
            {order.items.map((i) => (
              <Group key={i.id} justify="space-between" wrap="nowrap">
                <Text fz="sm">{i.quantity} × {i.product.name}</Text>
                <Text fz="sm" fw={600}>{formatPrice(i.unitPrice * i.quantity)}</Text>
              </Group>
            ))}
          </Stack>
          <OrderSummary subtotal={order.total} />
          <AdvanceButton order={order} onDone={onChanged} size="md" fullWidth />
        </Stack>
      )}
    </Drawer>
  );
}

export default function AdminOrders() {
  const [page, setPage] = useState(1);
  const { data, loading, error, reload } = useApi(() => getAdminOrders(page), [page]);
  const [viewingId, setViewingId] = useState(null);

  const orders = data?.orders ?? [];
  const viewing = orders.find((o) => o.id === viewingId);

  return (
    <>
      <PageHeader
        title="Orders"
        description={data ? `${data.total} orders · move each order forward as it progresses` : 'Review customer orders and update their status.'}
      />

      {error ? (
        <ErrorState error={error} onRetry={reload} />
      ) : (
        <Paper withBorder p="md">
          {loading && !data ? (
            <Stack gap="sm">{[1, 2, 3, 4].map((i) => <Skeleton key={i} h={52} />)}</Stack>
          ) : orders.length === 0 ? (
            <Text ta="center" c="dimmed" py="xl">No orders yet.</Text>
          ) : (
            <Table.ScrollContainer minWidth={760}>
              <Table verticalSpacing="sm" highlightOnHover>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th>Order</Table.Th><Table.Th>Customer</Table.Th><Table.Th>Date</Table.Th>
                    <Table.Th>Items</Table.Th><Table.Th>Total</Table.Th><Table.Th>Status</Table.Th><Table.Th />
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {orders.map((o) => (
                    <Table.Tr key={o.id}>
                      <Table.Td fw={600}>#{o.id}</Table.Td>
                      <Table.Td>
                        <Text fz="sm" fw={500}>{o.customer?.name ?? o.shipping.name}</Text>
                        <Text fz="xs" c="dimmed">{o.customer?.email}</Text>
                      </Table.Td>
                      <Table.Td fz="sm" c="dimmed">{formatDate(o.date)}</Table.Td>
                      <Table.Td>{itemCount(o)}</Table.Td>
                      <Table.Td fw={600}>{formatPrice(o.total)}</Table.Td>
                      <Table.Td><OrderStatusBadge status={o.status} size="sm" /></Table.Td>
                      <Table.Td>
                        <Group gap="xs" justify="flex-end" wrap="nowrap">
                          <AdvanceButton order={o} onDone={reload} />
                          <Tooltip label="View details">
                            <ActionIcon variant="subtle" onClick={() => setViewingId(o.id)} aria-label="View order"><IconEye size={18} /></ActionIcon>
                          </Tooltip>
                        </Group>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>
          )}

          {data?.lastPage > 1 && (
            <Group justify="center" mt="md">
              <Pagination total={data.lastPage} value={page} onChange={setPage} />
            </Group>
          )}
        </Paper>
      )}

      <OrderDrawer order={viewing} onClose={() => setViewingId(null)} onChanged={reload} />
    </>
  );
}

