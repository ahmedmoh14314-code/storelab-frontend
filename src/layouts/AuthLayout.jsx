import { Anchor, Box, Container, Group, Paper, Stack, Text } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import { Link, Outlet } from 'react-router-dom';

import Logo from '../components/Logo';

const YEAR = new Date().getFullYear();

// Centered-card sign-in shell, in the spirit of Shopify / Stripe / Apple ID:
// one focused task, nothing competing for attention.
export default function AuthLayout() {
  return (
    <Stack mih="100vh" gap={0} bg="gray.0">
      <Container size="lg" w="100%" py="lg">
        <Group justify="space-between">
          <Logo />
          <Anchor component={Link} to="/" fz="sm" c="dimmed" fw={500} underline="hover">
            <Group gap={6}><IconArrowLeft size={16} /> Back to store</Group>
          </Anchor>
        </Group>
      </Container>

      <Box style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }} px="md" py="xl">
        <Paper
          w="100%"
          maw={420}
          radius="lg"
          p={{ base: 'xl', sm: 40 }}
          bg="white"
          style={{
            border: '1px solid var(--mantine-color-gray-2)',
            boxShadow: '0 1px 2px rgba(16,24,40,0.04), 0 12px 32px -12px rgba(16,24,40,0.12)',
          }}
        >
          <Outlet />
        </Paper>
      </Box>

      <Container size="lg" w="100%" py="lg">
        <Group justify="center" gap="lg">
          <Text fz="xs" c="dimmed">© {YEAR} StoreLab</Text>
          <Anchor component={Link} to="/" fz="xs" c="dimmed">Help</Anchor>
          <Anchor component={Link} to="/" fz="xs" c="dimmed">Privacy</Anchor>
          <Anchor component={Link} to="/" fz="xs" c="dimmed">Terms</Anchor>
        </Group>
      </Container>
    </Stack>
  );
}
