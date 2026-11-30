import { Divider, Group, Stack, Text } from '@mantine/core';
import { formatPrice } from '../utils/format';

// The API charges no shipping fee: the order total equals the items subtotal.
export default function OrderSummary({ subtotal }) {
  return (
    <Stack gap="xs">
      <Group justify="space-between">
        <Text c="dimmed">Subtotal</Text>
        <Text fw={500}>{formatPrice(subtotal)}</Text>
      </Group>
      <Group justify="space-between">
        <Text c="dimmed">Shipping</Text>
        <Text fw={500} c="teal">Free</Text>
      </Group>
      <Divider my={4} />
      <Group justify="space-between">
        <Text fw={700}>Total</Text>
        <Text fw={800} fz="xl" c="navy.9">{formatPrice(subtotal)}</Text>
      </Group>
    </Stack>
  );
}
