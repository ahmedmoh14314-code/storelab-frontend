import {
  ActionIcon, Anchor, Button, Container, Grid, Group, Image, Paper, Progress, Stack, Text, Title, Tooltip,
} from '@mantine/core';
import { IconArrowLeft, IconLock, IconShoppingCartOff, IconTrash } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

import EmptyBlock from '../../components/EmptyBlock';
import OrderSummary from '../../components/OrderSummary';
import QuantityInput from '../../components/QuantityInput';
import { useCart } from '../../context/CartContext';
import { FREE_SHIPPING_FROM, formatPrice } from '../../utils/format';

function CartRow({ item }) {
  const { updateQty, removeItem } = useCart();
  const { product, quantity } = item;

  return (
    <Group wrap="nowrap" align="flex-start" gap="md" py="md" style={{ borderBottom: '1px solid var(--mantine-color-gray-2)' }}>
      <Image src={product.image} w={{ base: 80, sm: 100 }} h={{ base: 80, sm: 100 }} radius="md" alt={product.name} />
      <Stack gap={6} style={{ flex: 1, minWidth: 0 }}>
        <Group justify="space-between" wrap="nowrap" align="flex-start">
          <Anchor component={Link} to={`/products/${product.id}`} fw={600} c="navy.9" lineClamp={2}>
            {product.name}
          </Anchor>
          <Tooltip label="Remove">
            <ActionIcon variant="subtle" color="red" onClick={() => removeItem(product.id)} aria-label="Remove item">
              <IconTrash size={18} />
            </ActionIcon>
          </Tooltip>
        </Group>
        <Text fz="sm" c="dimmed">{formatPrice(product.price)} each</Text>
        <Group justify="space-between" mt={4}>
          <QuantityInput value={quantity} onChange={(v) => updateQty(product.id, v)} max={product.stock} size="sm" />
          <Text fw={700}>{formatPrice(product.price * quantity)}</Text>
        </Group>
      </Stack>
    </Group>
  );
}

export default function Cart() {
  const { items, subtotal, count, clear } = useCart();

  if (items.length === 0) {
    return (
      <Container size="md" py={64}>
        <EmptyBlock
          icon={IconShoppingCartOff}
          title="Your cart is empty"
          description="Looks like you haven't added anything yet. Start exploring our products."
          actionLabel="Start shopping"
          actionTo="/products"
        />
      </Container>
    );
  }

  const remaining = Math.max(0, FREE_SHIPPING_FROM - subtotal);

  return (
    <Container py={{ base: 'xl', md: 48 }}>
      <Group justify="space-between" align="flex-end" mb="xl">
        <Stack gap={2}>
          <Title order={1} fz={{ base: 28, md: 36 }}>Shopping cart</Title>
          <Text c="dimmed">{count} {count === 1 ? 'item' : 'items'} in your cart</Text>
        </Stack>
        <Button variant="subtle" color="red" onClick={clear}>Clear cart</Button>
      </Group>

      <Grid gutter="xl">
        <Grid.Col span={{ base: 12, md: 8 }}>
          <Paper withBorder px={{ base: 'md', sm: 'lg' }} py="xs">
            {items.map((item) => <CartRow key={item.product.id} item={item} />)}
            <Anchor component={Link} to="/products" fz="sm" fw={600} display="inline-block" py="md">
              <Group gap={4}><IconArrowLeft size={14} /> Continue shopping</Group>
            </Anchor>
          </Paper>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 4 }}>
          <Paper withBorder p="lg" pos="sticky" top={130}>
            <Title order={4} mb="md">Order summary</Title>
            <Paper bg="gray.0" p="sm" mb="md" radius="md">
              <Text fz="sm" mb={6}>
                {remaining > 0
                  ? <>Add <b>{formatPrice(remaining)}</b> more for free shipping</>
                  : 'You qualify for free shipping!'}
              </Text>
              <Progress value={Math.min(100, (subtotal / FREE_SHIPPING_FROM) * 100)} color={remaining > 0 ? 'amber.5' : 'teal'} size="sm" />
            </Paper>
            <OrderSummary subtotal={subtotal} />
            <Button component={Link} to="/checkout" fullWidth size="md" mt="lg" leftSection={<IconLock size={16} />}>
              Proceed to checkout
            </Button>
          </Paper>
        </Grid.Col>
      </Grid>
    </Container>
  );
}
