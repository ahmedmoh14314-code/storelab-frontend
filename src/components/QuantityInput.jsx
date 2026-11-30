import { ActionIcon, Group, Text } from '@mantine/core';
import { IconMinus, IconPlus } from '@tabler/icons-react';

// Compact quantity stepper used in product details and cart.
export default function QuantityInput({ value, onChange, max, size = 'md' }) {
  return (
    <Group
      gap={4}
      wrap="nowrap"
      p={3}
      w="fit-content"
      bd="1px solid gray.3"
      style={{ borderRadius: 'var(--mantine-radius-md)' }}
    >
      <ActionIcon variant="subtle" color="gray" size={size} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity">
        <IconMinus size={14} />
      </ActionIcon>
      <Text w={28} ta="center" fw={600} fz="sm">{value}</Text>
      <ActionIcon variant="subtle" color="gray" size={size} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase quantity">
        <IconPlus size={14} />
      </ActionIcon>
    </Group>
  );
}
