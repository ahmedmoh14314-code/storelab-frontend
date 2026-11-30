import {
  Anchor, Avatar, Box, Grid, Group, Paper, Progress, SimpleGrid, Skeleton, Stack, Table, Text, ThemeIcon, Title,
} from '@mantine/core';
import { IconAlertTriangle, IconCash, IconPackage, IconReceipt } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

import ErrorState from '../../components/ErrorState';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import PageHeader from '../../components/PageHeader';
import ProductImage from '../../components/ProductImage';
import StockBadge, { LOW_STOCK } from '../../components/StockBadge';
import { useApi } from '../../hooks/useApi';
import { getProducts } from '../../services/catalog';
import { ORDER_FLOW, getAllAdminOrders } from '../../services/orders';
import { formatDate, formatPrice } from '../../utils/format';

const STATUS_COLORS = { pending: 'yellow', processing: 'blue', shipped: 'indigo', delivered: 'teal' };

const loadDashboard = () => Promise.all([getProducts(), getAllAdminOrders()]);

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
  const { data, loading, error, reload } = useApi(loadDashboard);

  if (error) {
    return (
      <>
        <PageHeader title="Dashboard" description="A quick overview of your store." />
        <ErrorState error={error} onRetry={reload} />
      </>
    );
  }

  if (loading) {
    return (
      <>
        <PageHeader title="Dashboard" description="A quick overview of your store." />
        <SimpleGrid cols={{ base: 1, xs: 2, lg: 4 }} spacing="lg" mb="xl">
          {[1, 2, 3, 4].map((i) => <Skeleton key={i} h={120} radius="lg" />)}
        </SimpleGrid>
        <Skeleton h={360} radius="lg" />
      </>
    );
  }

  const [products, orders] = data;
  const revenue = orders.reduce((sum, o) => sum + o.total, 0);
  const lowStock = products.filter((p) => p.stock <= LOW_STOCK).sort((a, b) => a.stock - b.stock);

  return (
    <>
      <PageHeader title="Dashboard" description="A quick overview of your store." />

      <SimpleGrid cols={{ base: 1, xs: 2, lg: 4 }} spacing="lg" mb="xl">
        <StatCard icon={IconCash} label="Revenue" value={formatPrice(revenue)} color="teal" hint="All orders" />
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
            {orders.length === 0 ? (
              <Text c="dimmed" ta="center" py="xl">No orders yet.</Text>
            ) : (
              <Table.ScrollContainer minWidth={520}>
                <Table verticalSpacing="sm" highlightOnHover>
                  <Table.Thead>
                    <Table.Tr><Table.Th>Order</Table.Th><Table.Th>Customer</Table.Th><Table.Th>Date</Table.Th><Table.Th>Total</Table.Th><Table.Th>Status</Table.Th></Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {orders.slice(0, 6).map((o) => (
                      <Table.Tr key={o.id}>
                        <Table.Td fw={600}>#{o.id}</Table.Td>
                        <Table.Td>
                          <Group gap="xs" wrap="nowrap">
                            <Avatar size="sm" radius="xl" color="initials" name={o.customer?.name ?? o.shipping.name} />
                            <Text fz="sm">{o.customer?.name ?? o.shipping.name}</Text>
                          </Group>
                        </Table.Td>
                        <Table.Td c="dimmed" fz="sm">{formatDate(o.date)}</Table.Td>
                        <Table.Td fw={600}>{formatPrice(o.total)}</Table.Td>
                        <Table.Td><OrderStatusBadge status={o.status} size="sm" /></Table.Td>
                      </Table.Tr>
                    ))}
                  </Table.Tbody>
                </Table>
              </Table.ScrollContainer>
            )}
          </Paper>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 4 }}>
          <Stack gap="lg">
            <Paper withBorder p="lg">
              <Title order={4} mb="md">Orders by status</Title>
              <Stack gap="sm">
                {ORDER_FLOW.map((s) => {
                  const n = orders.filter((o) => o.status === s).length;
                  return (
                    <Stack key={s} gap={4}>
                      <Group justify="space-between"><Text fz="sm" tt="capitalize">{s}</Text><Text fz="sm" fw={600}>{n}</Text></Group>
                      <Progress value={orders.length ? (n / orders.length) * 100 : 0} color={STATUS_COLORS[s]} size="sm" />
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
              {lowStock.length === 0 ? (
                <Text c="dimmed" fz="sm">All products are well stocked.</Text>
              ) : (
                <Stack gap="sm">
                  {lowStock.map((p) => (
                    <Group key={p.id} wrap="nowrap" gap="sm">
                      <Box w={40} h={40} style={{ borderRadius: 'var(--mantine-radius-sm)', overflow: 'hidden', flexShrink: 0 }}>
                        <ProductImage src={p.image} alt="" h="100%" iconSize={16} />
                      </Box>
                      <Text fz="sm" fw={500} style={{ flex: 1 }} lineClamp={1}>{p.name}</Text>
                      <StockBadge stock={p.stock} />
                    </Group>
                  ))}
                </Stack>
              )}
            </Paper>
          </Stack>
        </Grid.Col>
      </Grid>
    </>
  );
}
