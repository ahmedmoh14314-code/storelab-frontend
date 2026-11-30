import { Group, Text } from '@mantine/core';
import { formatPrice } from '../utils/format';

export default function PriceText({ price, comparePrice, size = 'lg' }) {
  return (
    <Group gap={8} align="baseline">
      <Text fz={size} fw={700} c="navy.9">{formatPrice(price)}</Text>
      {comparePrice > price && (
        <Text fz="sm" c="dimmed" td="line-through">{formatPrice(comparePrice)}</Text>
      )}
    </Group>
  );
}
