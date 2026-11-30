import { useMemo } from 'react';
import {
  Box, Chip, Container, Grid, Group, NavLink, Paper, ScrollArea, Select, SimpleGrid, Stack,
  Text, TextInput, Title,
} from '@mantine/core';
import { IconSearch, IconMoodEmpty } from '@tabler/icons-react';
import { useSearchParams } from 'react-router-dom';

import ProductCard from '../../components/ProductCard';
import EmptyBlock from '../../components/EmptyBlock';
import { categories, getCategory, products } from '../../data/products';

const SORTS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Top rated' },
];

const sorters = {
  featured: (a, b) => Number(b.featured) - Number(a.featured),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
};

export default function Products() {
  const [params, setParams] = useSearchParams();
  const categoryId = params.get('category') ?? 'all';
  const query = params.get('q') ?? '';
  const sort = params.get('sort') ?? 'featured';

  const setParam = (key, value, empty) => {
    const next = new URLSearchParams(params);
    if (!value || value === empty) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const visible = useMemo(
    () =>
      products
        .filter((p) => categoryId === 'all' || p.categoryIds.includes(Number(categoryId)))
        .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
        .sort(sorters[sort] ?? sorters.featured),
    [categoryId, query, sort],
  );

  const current = categoryId === 'all' ? null : getCategory(categoryId);

  return (
    <Container py={{ base: 'xl', md: 48 }}>
      <Stack gap={4} mb="xl">
        <Title order={1} fz={{ base: 28, md: 36 }}>{current ? current.name : 'All products'}</Title>
        <Text c="dimmed">{current ? current.description : 'Browse our full collection of quality products.'}</Text>
      </Stack>

      {/* Category chips for small screens */}
      <ScrollArea hiddenFrom="md" mb="md" type="never">
        <Chip.Group value={categoryId} onChange={(v) => setParam('category', v, 'all')}>
          <Group gap="xs" wrap="nowrap">
            <Chip value="all">All</Chip>
            {categories.map((c) => <Chip key={c.id} value={String(c.id)}>{c.name}</Chip>)}
          </Group>
        </Chip.Group>
      </ScrollArea>

      <Grid gutter="xl">
        <Grid.Col span={{ base: 12, md: 3 }} visibleFrom="md">
          <Paper withBorder p="md" pos="sticky" top={130}>
            <Text fw={700} mb="sm">Categories</Text>
            <NavLink label="All products" active={categoryId === 'all'} onClick={() => setParam('category', 'all', 'all')}
              rightSection={<Text fz="xs" c="dimmed">{products.length}</Text>} style={{ borderRadius: 8 }} />
            {categories.map((c) => (
              <NavLink
                key={c.id}
                label={c.name}
                active={categoryId === String(c.id)}
                onClick={() => setParam('category', String(c.id), 'all')}
                rightSection={<Text fz="xs" c="dimmed">{products.filter((p) => p.categoryIds.includes(c.id)).length}</Text>}
                style={{ borderRadius: 8 }}
              />
            ))}
          </Paper>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 9 }}>
          <Group justify="space-between" mb="lg" gap="sm">
            <TextInput
              placeholder="Search products..."
              leftSection={<IconSearch size={16} />}
              value={query}
              onChange={(e) => setParam('q', e.currentTarget.value, '')}
              style={{ flex: 1 }}
              maw={360}
            />
            <Group gap="sm">
              <Text fz="sm" c="dimmed" visibleFrom="xs">{visible.length} items</Text>
              <Select data={SORTS} value={sort} onChange={(v) => setParam('sort', v, 'featured')} w={190} allowDeselect={false} />
            </Group>
          </Group>

          {visible.length === 0 ? (
            <EmptyBlock
              icon={IconMoodEmpty}
              title="No products found"
              description="Try another category or a different search term."
              actionLabel="Clear filters"
              actionTo="/products"
            />
          ) : (
            <SimpleGrid cols={{ base: 1, xs: 2, lg: 3 }} spacing="lg">
              {visible.map((p) => <Box key={p.id}><ProductCard product={p} /></Box>)}
            </SimpleGrid>
          )}
        </Grid.Col>
      </Grid>
    </Container>
  );
}
