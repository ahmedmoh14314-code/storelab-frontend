import {
  Anchor, Box, Container, Grid, Group, Paper, Stack, Stepper, Text, Title,
} from '@mantine/core';
import { IconArrowLeft, IconReceiptOff } from '@tabler/icons-react';
import { Link, useParams } from 'react-router-dom';

import EmptyBlock from '../../components/EmptyBlock';
import ErrorState from '../../components/ErrorState';
import LoadingState from '../../components/LoadingState';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import OrderSummary from '../../components/OrderSummary';
import ProductImage from '../../components/ProductImage';
import { useApi } from '../../hooks/useApi';
import { ORDER_FLOW, getMyOrder } from '../../services/orders';
import { formatDate, formatPrice } from '../../utils/format';

export default function OrderDetails() {
  const { id } = useParams();
  const { data: order, loading, error, reload } = useApi(() => getMyOrder(id), [id]);

  if (loading) return <LoadingState />;

  if (error?.status === 404) {
    return (
      <Container size="md" py={64}>
        <EmptyBlock icon={IconReceiptOff} title="Order not found" description="We couldn't find this order." actionLabel="Back to my orders" actionTo="/orders" />
      </Container>
    );
  }

  if (error) {
    return (
      <Container size="md" py={64}>
        <ErrorState error={error} onRetry={reload} title="Could not load this order" />
      </Container>
    );
  }

  return (
    <Container size="lg" py={{ base: 'xl', md: 48 }}>
      <Anchor component={Link} to="/orders" fz="sm" fw={600}>
        <Group gap={4}><IconArrowLeft size={14} /> Back to my orders</Group>
      </Anchor>

      <Group justify="space-between" align="flex-end" mt="md" mb="xl">
        <Stack gap={2}>
          <Title order={1} fz={{ base: 26, md: 32 }}>Order #{order.id}</Title>
          <Text c="dimmed">Placed on {formatDate(order.date)}</Text>
        </Stack>
        <OrderStatusBadge status={order.status} size="lg" />
      </Group>

      <Paper withBorder p="lg" mb="xl">
        <Stepper active={ORDER_FLOW.indexOf(order.status) + 1} size="sm" allowNextStepsSelect={false}>
          <Stepper.Step label="Placed" description="Order received" />
          <Stepper.Step label="Processing" description="Preparing items" />
          <Stepper.Step label="Shipped" description="On the way" />
          <Stepper.Step label="Delivered" description="Enjoy!" />
        </Stepper>
      </Paper>

      <Grid gutter="xl">
        <Grid.Col span={{ base: 12, md: 8 }}>
          <Paper withBorder p="lg">
            <Title order={4} mb="md">Items</Title>
            <Stack gap="md">
              {order.items.map((item) => (
                <Group key={item.id} wrap="nowrap" gap="md">
                  <Box w={64} h={64} style={{ borderRadius: 'var(--mantine-radius-md)', overflow: 'hidden', flexShrink: 0 }}>
                    <ProductImage src={item.product.image} alt={item.product.name} h="100%" iconSize={22} />
                  </Box>
                  <Stack gap={0} style={{ flex: 1 }}>
                    <Anchor component={Link} to={`/products/${item.product.id}`} fw={600} c="navy.9">{item.product.name}</Anchor>
                    <Text fz="sm" c="dimmed">{item.quantity} × {formatPrice(item.unitPrice)}</Text>
                  </Stack>
                  <Text fw={700}>{formatPrice(item.unitPrice * item.quantity)}</Text>
                </Group>
              ))}
            </Stack>
          </Paper>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 4 }}>
          <Stack gap="lg">
            <Paper withBorder p="lg">
              <Title order={4} mb="md">Summary</Title>
              <OrderSummary subtotal={order.total} />
            </Paper>
            <Paper withBorder p="lg">
              <Title order={4} mb="sm">Shipping to</Title>
              <Text fw={600}>{order.shipping.name}</Text>
              <Text fz="sm" c="dimmed">{order.shipping.address}</Text>
              <Text fz="sm" c="dimmed">{order.shipping.phone}</Text>
            </Paper>
          </Stack>
        </Grid.Col>
      </Grid>
    </Container>
  );
}
