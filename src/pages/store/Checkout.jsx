import { useState } from 'react';
import {
  Alert, Box, Button, Container, Grid, Group, Indicator, Paper, Radio, SimpleGrid, Stack, Text,
  Textarea, TextInput, ThemeIcon, Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconAlertCircle, IconCash, IconCircleCheck, IconShoppingCartOff } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

import EmptyBlock from '../../components/EmptyBlock';
import LoadingState from '../../components/LoadingState';
import OrderSummary from '../../components/OrderSummary';
import ProductImage from '../../components/ProductImage';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { checkout } from '../../services/orders';
import { formatPrice } from '../../utils/format';

export default function Checkout() {
  const { user } = useAuth();
  const { items, subtotal, loading, refresh } = useCart();
  const [placedOrder, setPlacedOrder] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);

  const form = useForm({
    initialValues: { name: user?.name ?? '', phone: '', address: '', city: '', postalCode: '', payment: 'cod' },
    validate: {
      name: (v) => (v.trim() ? null : 'Full name is required'),
      phone: (v) => (v.trim().length >= 7 ? null : 'Enter a valid phone number'),
      address: (v) => (v.trim() ? null : 'Address is required'),
      city: (v) => (v.trim() ? null : 'City is required'),
    },
  });

  const handleSubmit = async (values) => {
    setSubmitting(true);
    setServerError(null);
    try {
      const order = await checkout({
        shipping_name: values.name.trim(),
        shipping_phone: values.phone.trim(),
        // The API stores the address as one text field.
        shipping_address: [values.address, values.city, values.postalCode].map((s) => s.trim()).filter(Boolean).join(', '),
      });
      setPlacedOrder(order);
      await refresh();
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (placedOrder) {
    return (
      <Container size="sm" py={80}>
        <Paper withBorder p={{ base: 'xl', sm: 48 }}>
          <Stack align="center" ta="center" gap="sm">
            <ThemeIcon size={72} radius="xl" color="teal" variant="light"><IconCircleCheck size={40} /></ThemeIcon>
            <Title order={2}>Thank you for your order!</Title>
            <Text c="dimmed" maw={420}>
              Order <b>#{placedOrder.id}</b> was placed successfully. Total: <b>{formatPrice(placedOrder.total)}</b>, paid on delivery.
            </Text>
            <Group mt="md">
              <Button component={Link} to={`/orders/${placedOrder.id}`}>View order</Button>
              <Button component={Link} to="/products" variant="default">Continue shopping</Button>
            </Group>
          </Stack>
        </Paper>
      </Container>
    );
  }

  if (loading && items.length === 0) return <LoadingState />;

  if (items.length === 0) {
    return (
      <Container size="md" py={64}>
        <EmptyBlock
          icon={IconShoppingCartOff}
          title="Nothing to check out"
          description="Your cart is empty. Add some products before checking out."
          actionLabel="Browse products"
          actionTo="/products"
        />
      </Container>
    );
  }

  return (
    <Container py={{ base: 'xl', md: 48 }}>
      <Title order={1} fz={{ base: 28, md: 36 }} mb="xl">Checkout</Title>

      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Grid gutter="xl">
          <Grid.Col span={{ base: 12, md: 7 }}>
            <Stack gap="lg">
              <Paper withBorder p="lg">
                <Title order={4} mb="md">Shipping information</Title>
                <Stack gap="md">
                  <SimpleGrid cols={{ base: 1, sm: 2 }}>
                    <TextInput label="Full name" placeholder="John Doe" withAsterisk {...form.getInputProps('name')} />
                    <TextInput label="Phone" placeholder="+1 555 000 000" withAsterisk {...form.getInputProps('phone')} />
                  </SimpleGrid>
                  <Textarea label="Street address" placeholder="Street, building, apartment" withAsterisk autosize minRows={2} {...form.getInputProps('address')} />
                  <SimpleGrid cols={{ base: 1, sm: 2 }}>
                    <TextInput label="City" placeholder="City" withAsterisk {...form.getInputProps('city')} />
                    <TextInput label="Postal code" placeholder="12345 (optional)" {...form.getInputProps('postalCode')} />
                  </SimpleGrid>
                </Stack>
              </Paper>

              <Paper withBorder p="lg">
                <Title order={4} mb="md">Payment method</Title>
                <Radio.Group {...form.getInputProps('payment')}>
                  <Radio.Card value="cod" p="md" radius="md">
                    <Group wrap="nowrap">
                      <Radio.Indicator />
                      <IconCash size={22} />
                      <Stack gap={0}>
                        <Text fw={600}>Cash on delivery</Text>
                        <Text fz="sm" c="dimmed">Pay when your order arrives</Text>
                      </Stack>
                    </Group>
                  </Radio.Card>
                </Radio.Group>
              </Paper>
            </Stack>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 5 }}>
            <Paper withBorder p="lg" pos="sticky" top={130}>
              <Title order={4} mb="md">Order summary</Title>
              <Stack gap="sm" mb="lg">
                {items.map(({ id, product, quantity }) => (
                  <Group key={id} wrap="nowrap" gap="sm">
                    <Indicator label={quantity} size={18} color="gray.7">
                      <Box w={56} h={56} style={{ borderRadius: 'var(--mantine-radius-md)', overflow: 'hidden' }}>
                        <ProductImage src={product.image} alt={product.name} h="100%" iconSize={20} />
                      </Box>
                    </Indicator>
                    <Text fz="sm" fw={500} style={{ flex: 1 }} lineClamp={2}>{product.name}</Text>
                    <Text fz="sm" fw={600}>{formatPrice(product.price * quantity)}</Text>
                  </Group>
                ))}
              </Stack>
              <OrderSummary subtotal={subtotal} />
              {serverError && (
                <Alert color="red" variant="light" icon={<IconAlertCircle size={16} />} mt="md">{serverError}</Alert>
              )}
              <Button type="submit" fullWidth size="md" mt="lg" loading={submitting}>Place order</Button>
              <Text fz="xs" c="dimmed" ta="center" mt="sm">By placing your order you agree to our terms.</Text>
            </Paper>
          </Grid.Col>
        </Grid>
      </form>
    </Container>
  );
}
