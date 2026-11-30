import { ActionIcon, AppShell, Avatar, Burger, Button, Group, Menu, NavLink, Stack, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {
  IconBuildingStore, IconCategory, IconLayoutDashboard, IconLogout, IconPackage, IconReceipt,
} from '@tabler/icons-react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';

import Logo from '../components/Logo';
import { useAuth } from '../context/AuthContext';

const LINKS = [
  { label: 'Dashboard', to: '/admin', icon: IconLayoutDashboard, exact: true },
  { label: 'Products', to: '/admin/products', icon: IconPackage },
  { label: 'Categories', to: '/admin/categories', icon: IconCategory },
  { label: 'Orders', to: '/admin/orders', icon: IconReceipt },
];

export default function AdminLayout() {
  const [opened, { toggle, close }] = useDisclosure();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    navigate('/', { replace: true });
    logout();
  };

  return (
    <AppShell
      header={{ height: 64 }}
      navbar={{ width: 250, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding={{ base: 'md', md: 'xl' }}
    >
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group gap="sm">
            <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" aria-label="Toggle navigation" />
            <Logo to="/admin" />
            <Text fz="xs" fw={700} c="dimmed" tt="uppercase" visibleFrom="xs">Admin</Text>
          </Group>
          <Group gap="sm">
            <Button component={Link} to="/" variant="default" size="xs" leftSection={<IconBuildingStore size={14} />} visibleFrom="xs">
              View store
            </Button>
            <Menu position="bottom-end" shadow="md" width={220}>
              <Menu.Target>
                <ActionIcon variant="subtle" radius="xl" size="lg" aria-label="Account">
                  <Avatar radius="xl" color="initials" name={user?.name} size={34} />
                </ActionIcon>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Label>
                  <Text fz="sm" fw={600} c="dark">{user?.name}</Text>
                  <Text fz="xs" c="dimmed" truncate>{user?.email}</Text>
                </Menu.Label>
                <Menu.Divider />
                <Menu.Item color="red" leftSection={<IconLogout size={16} />} onClick={handleLogout}>Log out</Menu.Item>
              </Menu.Dropdown>
            </Menu>
          </Group>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <Stack gap={4}>
          <Text fz="xs" fw={700} c="dimmed" tt="uppercase" px="sm" mb={4}>Manage</Text>
          {LINKS.map(({ label, to, icon: Icon, exact }) => (
            <NavLink
              key={to}
              component={Link}
              to={to}
              label={label}
              leftSection={<Icon size={18} stroke={1.6} />}
              active={exact ? pathname === to : pathname.startsWith(to)}
              onClick={close}
              fw={600}
              style={{ borderRadius: 'var(--mantine-radius-md)' }}
            />
          ))}
        </Stack>
      </AppShell.Navbar>

      <AppShell.Main bg="gray.0">
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}
