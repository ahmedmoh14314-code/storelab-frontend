import { Group, Text, ThemeIcon } from '@mantine/core';
import { IconShoppingBag } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

export default function Logo({ to = '/', inverted = false }) {
  return (
    <Group component={Link} to={to} gap={8} wrap="nowrap" style={{ textDecoration: 'none' }}>
      <ThemeIcon size={34} radius="md" color={inverted ? 'amber.4' : 'navy.9'}>
        <IconShoppingBag size={20} color={inverted ? '#1a2b4c' : '#f5b544'} />
      </ThemeIcon>
      <Text fw={800} fz={20} ff="heading" c={inverted ? 'white' : 'navy.9'}>
        Store<Text span inherit c="amber.6">Lab</Text>
      </Text>
    </Group>
  );
}
