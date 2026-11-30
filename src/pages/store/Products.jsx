import { useMemo } from 'react';
import {
  Chip, Container, Grid, Group, NavLink, Paper, ScrollArea, Select, SimpleGrid, Stack,
  Text, TextInput, Title,
} from '@mantine/core';
import { IconMoodEmpty, IconSearch } from '@tabler/icons-react';
import { useSearchParams } from 'react-router-dom';

import EmptyBlock from '../../components/EmptyBlock';
import ErrorState from '../../components/ErrorState';
import ProductCard from '../../components/ProductCard';
import ProductGridSkeleton from '../../components/ProductGridSkeleton';
import { useApi } from '../../hooks/useApi';
import { getCategories, getProducts } from '../../services/catalog';
import { plural } from '../../utils/format';

const SORTS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'name', label: 'Name: A to Z' },
];

const sorters = {
  newest: (a, b) => b.id - a.id,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  name: (a, b) => a.name.localeCompare(b.name),
};

const inCategory = (product, id) => product.categories.some((c) => c.id === Number(id));

const loadCatalog = () => Promise.all([getProducts(), getCategories()]);

export default function Products() {
  const { data, loading, error, reload } = useApi(loadCatalog);
  const [products = [], categories = []] = data ?? [];

  const [params, setParams] = useSearchParams();
  const categoryId = params.get('category') ?? 'all';
  const query = params.get('q') ?? '';
  const sort = params.get('sort') ?? 'newest';

  const setParam = (key, value, empty) => {
    const next = new URLSearchParams(params);
    if (!value || value === empty) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const visible = useMemo(
    () =>
      products
        .filter((p) => categoryId === 'all' || inCategory(p, categoryId))
        .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
        .sort(sorters[sort] ?? sorters.newest),
    [products, categoryId, query, sort],
  );

  const current = categories.find((c) => String(c.id) === categoryId);

  return (
    <Container py={{ base: 'xl', md: 48 }}>
      <Stack gap={4} mb="xl">
        <Title order={1} fz={{ base: 28, md: 36 }}>{current ? current.name : 'All products'}</Title>
        <Text c="dimmed">
          {current ? `Browse our ${current.name.toLowerCase()} collection.` : 'Browse our full collection of quality products.'}
        </Text>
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
            <NavLink
              label="All products"
              active={categoryId === 'all'}
              onClick={() => setParam('category', 'all', 'all')}
              rightSection={<Text fz="xs" c="dimmed">{products.length}</Text>}
              style={{ borderRadius: 8 }}
            />
            {categories.map((c) => (
              <NavLink
                key={c.id}
                label={c.name}
                active={categoryId === String(c.id)}
                onClick={() => setParam('category', String(c.id), 'all')}
                rightSection={<Text fz="xs" c="dimmed">{products.filter((p) => inCategory(p, c.id)).length}</Text>}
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
              {!loading && <Text fz="sm" c="dimmed" visibleFrom="xs">{plural(visible.length, 'item')}</Text>}
              <Select data={SORTS} value={sort} onChange={(v) => setParam('sort', v, 'newest')} w={190} allowDeselect={false} />
            </Group>
          </Group>

          {error ? (
            <ErrorState error={error} onRetry={reload} title="Could not load products" />
          ) : loading ? (
            <ProductGridSkeleton />
          ) : visible.length === 0 ? (
            <EmptyBlock
              icon={IconMoodEmpty}
              title="No products found"
              description="Try another category or a different search term."
              actionLabel="Clear filters"
              actionTo="/products"
            />
          ) : (
            <SimpleGrid cols={{ base: 1, xs: 2, lg: 3 }} spacing="lg">
              {visible.map((p) => <ProductCard key={p.id} product={p} />)}
            </SimpleGrid>
          )}
        </Grid.Col>
      </Grid>
    </Container>
  );
}
