import { Anchor, Box, Center, Group, Paper, SimpleGrid, Stack, Text, ThemeIcon, Title } from '@mantine/core';
import { IconArrowLeft, IconLock, IconTruckDelivery, IconRotateClockwise } from '@tabler/icons-react';
import { Link, Outlet } from 'react-router-dom';

import Logo from '../components/Logo';

const YEAR = new Date().getFullYear();

const PERKS = [
  { icon: IconTruckDelivery, text: 'Free shipping on orders over $100' },
  { icon: IconRotateClockwise, text: '30-day hassle-free returns' },
  { icon: IconLock, text: 'Secure checkout, always' },
];

export default function AuthLayout() {
  return (
    <SimpleGrid cols={{ base: 1, md: 2 }} spacing={0} mih="100vh">
      <Box
        visibleFrom="md"
        p={56}
        c="white"
        style={{
          background:
            'linear-gradient(160deg, rgba(26,43,76,0.92), rgba(26,43,76,0.75)), url(https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=80) center/cover',
        }}
      >
        <Stack justify="space-between" h="100%">
          <Logo inverted />
          <Stack gap="lg" maw={420}>
            <Title order={1} c="white" fz={40} lh={1.15}>
              Everything you love, in one simple store.
            </Title>
            <Stack gap="sm">
              {PERKS.map(({ icon: Icon, text }) => (
                <Group key={text} gap="sm">
                  <ThemeIcon variant="white" color="navy" radius="xl"><Icon size={16} /></ThemeIcon>
                  <Text>{text}</Text>
                </Group>
              ))}
            </Stack>
          </Stack>
          <Text fz="sm" c="gray.4">© {YEAR} StoreLab</Text>
        </Stack>
      </Box>

      <Center bg="gray.0" p={{ base: 'md', sm: 'xl' }}>
        <Stack w="100%" maw={440} gap="lg">
          <Group justify="space-between">
            <Box hiddenFrom="md"><Logo /></Box>
            <Anchor component={Link} to="/" fz="sm" c="dimmed" ml="auto">
              <Group gap={4}><IconArrowLeft size={14} /> Back to store</Group>
            </Anchor>
          </Group>
          <Paper withBorder shadow="sm" p={{ base: 'lg', sm: 'xl' }}>
            <Outlet />
          </Paper>
        </Stack>
      </Center>
    </SimpleGrid>
  );
}
