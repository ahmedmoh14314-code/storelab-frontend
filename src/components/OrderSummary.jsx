import { Divider, Group, Stack, Text } from '@mantine/core';
import { formatPrice, shippingFor } from '../utils/format';

export default function OrderSummary({ subtotal }) {
  const shipping = shippingFor(subtotal);
  return (
    <Stack gap="xs">
      <Group justify="space-between">
        <Text c="dimmed">Subtotal</Text>
        <Text fw={500}>{formatPrice(subtotal)}</Text>
      </Group>
      <Group justify="space-between">
        <Text c="dimmed">Shipping</Text>
        <Text fw={500} c={shipping === 0 ? 'teal' : undefined}>
          {shipping === 0 ? 'Free' : formatPrice(shipping)}
        </Text>
      </Group>
      <Divider my={4} />
      <Group justify="space-between">
        <Text fw={700}>Total</Text>
        <Text fw={800} fz="xl" c="navy.9">{formatPrice(subtotal + shipping)}</Text>
      </Group>
    </Stack>
  );
}
