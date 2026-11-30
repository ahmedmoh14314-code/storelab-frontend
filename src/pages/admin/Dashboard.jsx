import {
  Anchor, Avatar, Group, Image, Paper, Progress, SimpleGrid, Stack, Table, Text, ThemeIcon, Title, Grid,
} from '@mantine/core';
import { IconAlertTriangle, IconCash, IconPackage, IconReceipt } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

import OrderStatusBadge from '../../components/OrderStatusBadge';
import PageHeader from '../../components/PageHeader';
import StockBadge, { LOW_STOCK } from '../../components/StockBadge';
import { ORDER_STATUSES, orders, orderTotal } from '../../data/orders';
import { products } from '../../data/products';
import { formatDate, formatPrice } from '../../utils/format';

const STATUS_COLORS = { pending: 'yellow', processing: 'blue', shipped: 'indigo', delivered: 'teal', cancelled: 'red' };

function StatCard({ icon: Icon, label, value, color, hint }) {
  return (
    <Paper withBorder p="lg">
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <Stack gap={4}>
          <Text fz="xs" c="dimmed" tt="uppercase" fw={700}>{label}</Text>
          <Text fz={{ base: 24, xl: 28 }} fw={800} ff="heading" lh={1.2}>{value}</Text>
          <Text fz="xs" c="dimmed">{hint}</Text>
        </Stack>
        <ThemeIcon size={44} radius="md" variant="light" color={color}><Icon size={22} /></ThemeIcon>
      </Group>
    </Paper>
  );
}

export default function Dashboard() {
  const revenue = orders.filter((o) => o.status !== 'cancelled').reduce((s, o) => s + orderTotal(o), 0);
  const lowStock = products.filter((p) => p.stock <= LOW_STOCK).sort((a, b) => a.stock - b.stock);

  return (
    <>
      <PageHeader title="Dashboard" description="A quick overview of your store." />

      <SimpleGrid cols={{ base: 1, xs: 2, lg: 4 }} spacing="lg" mb="xl">
        <StatCard icon={IconCash} label="Revenue" value={formatPrice(revenue)} color="teal" hint="Excluding cancelled orders" />
        <StatCard icon={IconReceipt} label="Orders" value={orders.length} color="blue" hint={`${orders.filter((o) => o.status === 'pending').length} pending`} />
        <StatCard icon={IconPackage} label="Products" value={products.length} color="navy" hint={`${products.reduce((s, p) => s + p.stock, 0)} units in stock`} />
        <StatCard icon={IconAlertTriangle} label="Low stock" value={lowStock.length} color="orange" hint={`${LOW_STOCK} units or fewer`} />
      </SimpleGrid>

      <Grid gutter="lg">
        <Grid.Col span={{ base: 12, lg: 8 }}>
          <Paper withBorder p="lg" h="100%">
            <Group justify="space-between" mb="md">
              <Title order={4}>Recent orders</Title>
              <Anchor component={Link} to="/admin/orders" fz="sm" fw={600}>View all</Anchor>
            </Group>
            <Table.ScrollContainer minWidth={520}>
              <Table verticalSpacing="sm" highlightOnHover>
                <Table.Thead>
                  <Table.Tr><Table.Th>Order</Table.Th><Table.Th>Customer</Table.Th><Table.Th>Date</Table.Th><Table.Th>Total</Table.Th><Table.Th>Status</Table.Th></Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {orders.slice(0, 5).map((o) => (
                    <Table.Tr key={o.id}>
                      <Table.Td fw={600}>#{o.id}</Table.Td>
                      <Table.Td>
                        <Group gap="xs" wrap="nowrap">
                          <Avatar size="sm" radius="xl" color="initials" name={o.customer} />
                          <Text fz="sm">{o.customer}</Text>
                        </Group>
                      </Table.Td>
                      <Table.Td c="dimmed" fz="sm">{formatDate(o.date)}</Table.Td>
                      <Table.Td fw={600}>{formatPrice(orderTotal(o))}</Table.Td>
                      <Table.Td><OrderStatusBadge status={o.status} size="sm" /></Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>
          </Paper>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 4 }}>
          <Stack gap="lg">
            <Paper withBorder p="lg">
              <Title order={4} mb="md">Orders by status</Title>
              <Stack gap="sm">
                {ORDER_STATUSES.map((s) => {
                  const n = orders.filter((o) => o.status === s).length;
                  return (
                    <Stack key={s} gap={4}>
                      <Group justify="space-between"><Text fz="sm" tt="capitalize">{s}</Text><Text fz="sm" fw={600}>{n}</Text></Group>
                      <Progress value={(n / orders.length) * 100} color={STATUS_COLORS[s]} size="sm" />
                    </Stack>
                  );
                })}
              </Stack>
            </Paper>

            <Paper withBorder p="lg">
              <Group justify="space-between" mb="md">
                <Title order={4}>Low stock</Title>
                <Anchor component={Link} to="/admin/products" fz="sm" fw={600}>Manage</Anchor>
              </Group>
              <Stack gap="sm">
                {lowStock.map((p) => (
                  <Group key={p.id} wrap="nowrap" gap="sm">
                    <Image src={p.image} w={40} h={40} radius="sm" alt="" />
                    <Text fz="sm" fw={500} style={{ flex: 1 }} lineClamp={1}>{p.name}</Text>
                    <StockBadge stock={p.stock} />
                  </Group>
                ))}
              </Stack>
            </Paper>
          </Stack>
        </Grid.Col>
      </Grid>
    </>
  );
}
