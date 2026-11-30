import {
  Anchor, Container, Grid, Group, Image, Paper, Stack, Stepper, Text, Title, Alert,
} from '@mantine/core';
import { IconArrowLeft, IconReceiptOff, IconX } from '@tabler/icons-react';
import { Link, useParams } from 'react-router-dom';

import EmptyBlock from '../../components/EmptyBlock';
import OrderStatusBadge from '../../components/OrderStatusBadge';
import OrderSummary from '../../components/OrderSummary';
import { getOrder, orderTotal } from '../../data/orders';
import { getProduct } from '../../data/products';
import { formatDate, formatPrice } from '../../utils/format';

const STEPS = ['pending', 'processing', 'shipped', 'delivered'];

export default function OrderDetails() {
  const { id } = useParams();
  const order = getOrder(id);

  if (!order) {
    return (
      <Container size="md" py={64}>
        <EmptyBlock icon={IconReceiptOff} title="Order not found" description="We couldn't find this order." actionLabel="Back to my orders" actionTo="/orders" />
      </Container>
    );
  }

  const cancelled = order.status === 'cancelled';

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
        {cancelled ? (
          <Alert color="red" icon={<IconX size={18} />} title="This order was cancelled">
            If you were charged, the refund will appear within 5–7 business days.
          </Alert>
        ) : (
          <Stepper active={STEPS.indexOf(order.status) + 1} size="sm" allowNextStepsSelect={false}>
            <Stepper.Step label="Placed" description="Order received" />
            <Stepper.Step label="Processing" description="Preparing items" />
            <Stepper.Step label="Shipped" description="On the way" />
            <Stepper.Step label="Delivered" description="Enjoy!" />
          </Stepper>
        )}
      </Paper>

      <Grid gutter="xl">
        <Grid.Col span={{ base: 12, md: 8 }}>
          <Paper withBorder p="lg">
            <Title order={4} mb="md">Items</Title>
            <Stack gap="md">
              {order.items.map((item) => (
                <Group key={item.productId} wrap="nowrap" gap="md">
                  <Image src={getProduct(item.productId)?.image} w={64} h={64} radius="md" alt={item.name} />
                  <Stack gap={0} style={{ flex: 1 }}>
                    <Text fw={600}>{item.name}</Text>
                    <Text fz="sm" c="dimmed">{item.quantity} × {formatPrice(item.price)}</Text>
                  </Stack>
                  <Text fw={700}>{formatPrice(item.price * item.quantity)}</Text>
                </Group>
              ))}
            </Stack>
          </Paper>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 4 }}>
          <Stack gap="lg">
            <Paper withBorder p="lg">
              <Title order={4} mb="md">Summary</Title>
              <OrderSummary subtotal={orderTotal(order)} />
            </Paper>
            <Paper withBorder p="lg">
              <Title order={4} mb="sm">Shipping address</Title>
              <Text fw={600}>{order.shipping.name}</Text>
              <Text fz="sm" c="dimmed">{order.shipping.address}</Text>
              <Text fz="sm" c="dimmed">{order.shipping.city}, {order.shipping.postalCode}</Text>
              <Text fz="sm" c="dimmed">{order.shipping.phone}</Text>
            </Paper>
          </Stack>
        </Grid.Col>
      </Grid>
    </Container>
  );
}
