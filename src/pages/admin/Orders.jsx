import { useState } from 'react';
import {
  ActionIcon, Divider, Drawer, Group, Paper, SegmentedControl, ScrollArea, Select, Stack, Table, Text, Tooltip,
} from '@mantine/core';
import { IconEye } from '@tabler/icons-react';

import OrderStatusBadge from '../../components/OrderStatusBadge';
import OrderSummary from '../../components/OrderSummary';
import PageHeader from '../../components/PageHeader';
import { ORDER_STATUSES, orders as sampleOrders, orderTotal } from '../../data/orders';
import { formatDate, formatPrice } from '../../utils/format';

const STATUS_OPTIONS = ORDER_STATUSES.map((s) => ({ value: s, label: s[0].toUpperCase() + s.slice(1) }));

function OrderDrawer({ order, onClose }) {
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
            <Text fz="sm">{order.customer}</Text>
            <Text fz="sm" c="dimmed">{order.email}</Text>
            <Text fz="sm" c="dimmed">{order.shipping.phone}</Text>
            <Divider my="sm" />
            <Text fw={700} mb={4}>Ship to</Text>
            <Text fz="sm" c="dimmed">{order.shipping.address}, {order.shipping.city} {order.shipping.postalCode}</Text>
          </Paper>
          <Stack gap="xs">
            <Text fw={700}>Items</Text>
            {order.items.map((i) => (
              <Group key={i.productId} justify="space-between" wrap="nowrap">
                <Text fz="sm">{i.quantity} × {i.name}</Text>
                <Text fz="sm" fw={600}>{formatPrice(i.price * i.quantity)}</Text>
              </Group>
            ))}
          </Stack>
          <OrderSummary subtotal={orderTotal(order)} />
        </Stack>
      )}
    </Drawer>
  );
}

export default function AdminOrders() {
  // Local copy so status changes are reflected in the UI. Replace with API data later.
  const [orders, setOrders] = useState(sampleOrders);
  const [filter, setFilter] = useState('all');
  const [viewingId, setViewingId] = useState(null);

  const updateStatus = (id, status) =>
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));

  const visible = orders.filter((o) => filter === 'all' || o.status === filter);
  const viewing = orders.find((o) => o.id === viewingId);

  return (
    <>
      <PageHeader title="Orders" description="Review customer orders and update their status." />

      <ScrollArea type="never" mb="md">
        <SegmentedControl
          value={filter}
          onChange={setFilter}
          data={[{ value: 'all', label: 'All' }, ...STATUS_OPTIONS]}
        />
      </ScrollArea>

      <Paper withBorder p="md">
        <Table.ScrollContainer minWidth={720}>
          <Table verticalSpacing="sm" highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Order</Table.Th><Table.Th>Customer</Table.Th><Table.Th>Date</Table.Th>
                <Table.Th>Items</Table.Th><Table.Th>Total</Table.Th><Table.Th>Status</Table.Th><Table.Th />
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {visible.map((o) => (
                <Table.Tr key={o.id}>
                  <Table.Td fw={600}>#{o.id}</Table.Td>
                  <Table.Td>
                    <Text fz="sm" fw={500}>{o.customer}</Text>
                    <Text fz="xs" c="dimmed">{o.email}</Text>
                  </Table.Td>
                  <Table.Td fz="sm" c="dimmed">{formatDate(o.date)}</Table.Td>
                  <Table.Td>{o.items.reduce((s, i) => s + i.quantity, 0)}</Table.Td>
                  <Table.Td fw={600}>{formatPrice(orderTotal(o))}</Table.Td>
                  <Table.Td>
                    <Select
                      data={STATUS_OPTIONS}
                      value={o.status}
                      onChange={(v) => updateStatus(o.id, v)}
                      allowDeselect={false}
                      size="xs"
                      w={140}
                      aria-label="Order status"
                    />
                  </Table.Td>
                  <Table.Td>
                    <Tooltip label="View details">
                      <ActionIcon variant="subtle" onClick={() => setViewingId(o.id)} aria-label="View order"><IconEye size={18} /></ActionIcon>
                    </Tooltip>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
        {visible.length === 0 && <Text ta="center" c="dimmed" py="xl">No orders with this status.</Text>}
      </Paper>

      <OrderDrawer order={viewing} onClose={() => setViewingId(null)} />
    </>
  );
}
