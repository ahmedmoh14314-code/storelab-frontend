import { useState } from 'react';
import {
  Button, Container, Grid, Group, Image, Indicator, Paper, Radio, SimpleGrid, Stack, Text,
  Textarea, TextInput, ThemeIcon, Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconCash, IconCircleCheck, IconShoppingCartOff } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

import EmptyBlock from '../../components/EmptyBlock';
import OrderSummary from '../../components/OrderSummary';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/format';

export default function Checkout() {
  const { items, subtotal, clear } = useCart();
  const [placed, setPlaced] = useState(false);

  const form = useForm({
    initialValues: { name: '', email: '', phone: '', address: '', city: '', postalCode: '', notes: '', payment: 'cod' },
    validate: {
      name: (v) => (v.trim() ? null : 'Full name is required'),
      email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? null : 'Enter a valid email'),
      phone: (v) => (v.trim().length >= 7 ? null : 'Enter a valid phone number'),
      address: (v) => (v.trim() ? null : 'Address is required'),
      city: (v) => (v.trim() ? null : 'City is required'),
    },
  });

  // UI only: the API call to create the order goes here later.
  const handleSubmit = () => {
    setPlaced(true);
    clear();
  };

  if (placed) {
    return (
      <Container size="sm" py={80}>
        <Paper withBorder p={{ base: 'xl', sm: 48 }}>
          <Stack align="center" ta="center" gap="sm">
            <ThemeIcon size={72} radius="xl" color="teal" variant="light"><IconCircleCheck size={40} /></ThemeIcon>
            <Title order={2}>Thank you for your order!</Title>
            <Text c="dimmed" maw={420}>We've received your order and will send you a confirmation email shortly.</Text>
            <Group mt="md">
              <Button component={Link} to="/orders">View my orders</Button>
              <Button component={Link} to="/products" variant="default">Continue shopping</Button>
            </Group>
          </Stack>
        </Paper>
      </Container>
    );
  }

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
                  <TextInput label="Full name" placeholder="John Doe" withAsterisk {...form.getInputProps('name')} />
                  <SimpleGrid cols={{ base: 1, sm: 2 }}>
                    <TextInput label="Email" placeholder="you@example.com" withAsterisk {...form.getInputProps('email')} />
                    <TextInput label="Phone" placeholder="+1 555 000 000" withAsterisk {...form.getInputProps('phone')} />
                  </SimpleGrid>
                  <TextInput label="Street address" placeholder="123 Main Street" withAsterisk {...form.getInputProps('address')} />
                  <SimpleGrid cols={{ base: 1, sm: 2 }}>
                    <TextInput label="City" placeholder="City" withAsterisk {...form.getInputProps('city')} />
                    <TextInput label="Postal code" placeholder="12345" {...form.getInputProps('postalCode')} />
                  </SimpleGrid>
                  <Textarea label="Order notes" placeholder="Anything we should know? (optional)" autosize minRows={2} {...form.getInputProps('notes')} />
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
                {items.map(({ product, quantity }) => (
                  <Group key={product.id} wrap="nowrap" gap="sm">
                    <Indicator label={quantity} size={18} color="gray.7">
                      <Image src={product.image} w={56} h={56} radius="md" alt={product.name} />
                    </Indicator>
                    <Text fz="sm" fw={500} style={{ flex: 1 }} lineClamp={2}>{product.name}</Text>
                    <Text fz="sm" fw={600}>{formatPrice(product.price * quantity)}</Text>
                  </Group>
                ))}
              </Stack>
              <OrderSummary subtotal={subtotal} />
              <Button type="submit" fullWidth size="md" mt="lg">Place order</Button>
              <Text fz="xs" c="dimmed" ta="center" mt="sm">By placing your order you agree to our terms.</Text>
            </Paper>
          </Grid.Col>
        </Grid>
      </form>
    </Container>
  );
}
