import { useEffect, useState } from 'react';
import {
  ActionIcon, Anchor, Avatar, Box, Burger, Button, Container, Divider, Drawer, Group,
  Indicator, Menu, NavLink, SimpleGrid, Stack, Text, TextInput,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import {
  IconBrandFacebook, IconBrandInstagram, IconBrandX, IconLayoutDashboard, IconLogin,
  IconLogout, IconPackage, IconSearch, IconShoppingCart, IconUser, IconUserPlus,
} from '@tabler/icons-react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';

import Logo from '../components/Logo';
import { useCart } from '../context/CartContext';
import { categories } from '../data/products';

const YEAR = new Date().getFullYear();

const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/products' },
  { label: 'My Orders', to: '/orders' },
];

function SearchBox({ onDone }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const submit = (e) => {
    e.preventDefault();
    navigate(`/products${query ? `?q=${encodeURIComponent(query)}` : ''}`);
    onDone?.();
  };

  return (
    <form onSubmit={submit}>
      <TextInput
        placeholder="Search products..."
        leftSection={<IconSearch size={16} />}
        radius="xl"
        value={query}
        onChange={(e) => setQuery(e.currentTarget.value)}
      />
    </form>
  );
}

function UserMenu() {
  return (
    <Menu width={220} position="bottom-end" shadow="md">
      <Menu.Target>
        <ActionIcon variant="subtle" color="gray" size="lg" radius="xl" aria-label="Account">
          <Avatar size={30} radius="xl" color="navy">
            <IconUser size={16} />
          </Avatar>
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Label>Account</Menu.Label>
        <Menu.Item component={Link} to="/login" leftSection={<IconLogin size={16} />}>Sign in</Menu.Item>
        <Menu.Item component={Link} to="/register" leftSection={<IconUserPlus size={16} />}>Create account</Menu.Item>
        <Menu.Item component={Link} to="/orders" leftSection={<IconPackage size={16} />}>My orders</Menu.Item>
        <Menu.Divider />
        <Menu.Item component={Link} to="/admin" leftSection={<IconLayoutDashboard size={16} />}>Admin panel</Menu.Item>
        <Menu.Item color="red" leftSection={<IconLogout size={16} />}>Log out</Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}

function Header() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const { count } = useCart();
  const { pathname } = useLocation();

  const isActive = (to) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

  return (
    <Box component="header" pos="sticky" top={0} bg="white" style={{ zIndex: 100, borderBottom: '1px solid var(--mantine-color-gray-2)' }}>
      <Box bg="navy.9" py={6}>
        <Text c="white" fz="xs" ta="center" fw={500}>
          Free shipping on orders over $100 · 30-day easy returns
        </Text>
      </Box>

      <Container h={68}>
        <Group h="100%" justify="space-between" wrap="nowrap" gap="lg">
          <Group gap="xl" wrap="nowrap">
            <Burger opened={opened} onClick={toggle} hiddenFrom="md" size="sm" aria-label="Open menu" />
            <Logo />
            <Group gap={4} visibleFrom="md">
              {NAV.map((item) => (
                <Button
                  key={item.to}
                  component={Link}
                  to={item.to}
                  variant={isActive(item.to) ? 'light' : 'subtle'}
                  color={isActive(item.to) ? 'navy' : 'gray'}
                  fw={600}
                >
                  {item.label}
                </Button>
              ))}
            </Group>
          </Group>

          <Group gap="sm" wrap="nowrap">
            <Box w={280} visibleFrom="lg"><SearchBox /></Box>
            <Indicator label={count} size={18} color="amber.6" disabled={count === 0} offset={4}>
              <ActionIcon component={Link} to="/cart" variant="subtle" color="gray" size="lg" radius="xl" aria-label="Cart">
                <IconShoppingCart size={22} />
              </ActionIcon>
            </Indicator>
            <UserMenu />
          </Group>
        </Group>
      </Container>

      <Drawer opened={opened} onClose={close} size="xs" title={<Logo />} hiddenFrom="md">
        <Stack gap="md">
          <SearchBox onDone={close} />
          <Box>
            {NAV.map((item) => (
              <NavLink key={item.to} component={Link} to={item.to} label={item.label} active={isActive(item.to)} onClick={close} fw={600} />
            ))}
          </Box>
          <Divider label="Categories" labelPosition="left" />
          <Box>
            {categories.map((c) => (
              <NavLink key={c.id} component={Link} to={`/products?category=${c.id}`} label={c.name} onClick={close} />
            ))}
          </Box>
          <Divider />
          <Group grow>
            <Button component={Link} to="/login" variant="default" onClick={close}>Sign in</Button>
            <Button component={Link} to="/register" onClick={close}>Register</Button>
          </Group>
        </Stack>
      </Drawer>
    </Box>
  );
}

function Footer() {
  const columns = [
    { title: 'Shop', links: categories.slice(0, 4).map((c) => ({ label: c.name, to: `/products?category=${c.id}` })) },
    { title: 'Account', links: [{ label: 'Sign in', to: '/login' }, { label: 'Register', to: '/register' }, { label: 'My orders', to: '/orders' }, { label: 'Cart', to: '/cart' }] },
    { title: 'Help', links: [{ label: 'Shipping', to: '/' }, { label: 'Returns', to: '/' }, { label: 'Contact us', to: '/' }] },
  ];

  return (
    <Box component="footer" bg="navy.9" c="gray.4" mt={80}>
      <Container py={56}>
        <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }} spacing="xl">
          <Stack gap="sm">
            <Logo inverted />
            <Text fz="sm" maw={260}>Quality products, fair prices and fast delivery. Thoughtfully picked for everyday life.</Text>
            <Group gap="xs">
              {[IconBrandInstagram, IconBrandFacebook, IconBrandX].map((Icon, i) => (
                <ActionIcon key={i} variant="subtle" color="gray.4" radius="xl" aria-label="Social link">
                  <Icon size={18} />
                </ActionIcon>
              ))}
            </Group>
          </Stack>
          {columns.map((col) => (
            <Stack key={col.title} gap={8}>
              <Text c="white" fw={700} mb={4}>{col.title}</Text>
              {col.links.map((l) => (
                <Anchor key={l.label} component={Link} to={l.to} c="gray.4" fz="sm">{l.label}</Anchor>
              ))}
            </Stack>
          ))}
        </SimpleGrid>
        <Divider color="navy.7" my="xl" />
        <Text fz="xs" ta="center">© {YEAR} StoreLab. All rights reserved.</Text>
      </Container>
    </Box>
  );
}

export default function StoreLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Box bg="gray.0" mih="100vh" style={{ display: 'flex', flexDirection: 'column' }}>
      <Header />
      <Box component="main" style={{ flex: 1 }}>
        <Outlet />
      </Box>
      <Footer />
    </Box>
  );
}
