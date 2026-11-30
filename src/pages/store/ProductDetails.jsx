import { useState } from 'react';
import {
  Anchor, AspectRatio, Badge, Breadcrumbs, Button, Container, Divider, Grid, Group,
  Paper, SimpleGrid, Stack, Tabs, Text, ThemeIcon, Title,
} from '@mantine/core';
import {
  IconCash, IconPackageOff, IconShieldCheck, IconShoppingBagPlus, IconTruckDelivery,
} from '@tabler/icons-react';
import { Link, useParams } from 'react-router-dom';

import EmptyBlock from '../../components/EmptyBlock';
import ErrorState from '../../components/ErrorState';
import LoadingState from '../../components/LoadingState';
import PriceText from '../../components/PriceText';
import ProductCard from '../../components/ProductCard';
import ProductImage from '../../components/ProductImage';
import QuantityInput from '../../components/QuantityInput';
import StockBadge from '../../components/StockBadge';
import { useCart } from '../../context/CartContext';
import { useApi } from '../../hooks/useApi';
import { getProduct, getProducts } from '../../services/catalog';

const loadProductPage = async (id) => {
  const [product, all] = await Promise.all([getProduct(id), getProducts()]);
  const categoryIds = product.categories.map((c) => c.id);
  const related = all
    .filter((p) => p.id !== product.id && p.categories.some((c) => categoryIds.includes(c.id)))
    .slice(0, 4);
  return { product, related };
};

export default function ProductDetails() {
  const { id } = useParams();
  const { data, loading, error, reload } = useApi(() => loadProductPage(id), [id]);

  if (loading) return <LoadingState />;

  if (error?.status === 404) {
    return (
      <Container py={64}>
        <EmptyBlock
          icon={IconPackageOff}
          title="Product not found"
          description="The product you are looking for doesn't exist or was removed."
          actionLabel="Back to shop"
          actionTo="/products"
        />
      </Container>
    );
  }

  if (error) {
    return (
      <Container py={64}>
        <ErrorState error={error} onRetry={reload} title="Could not load this product" />
      </Container>
    );
  }

  // `key` resets the quantity when navigating to another product.
  return <ProductView key={data.product.id} product={data.product} related={data.related} />;
}

function ProductView({ product, related }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [adding, setAdding] = useState(false);
  const soldOut = product.stock === 0;
  const mainCategory = product.categories[0];

  const handleAdd = async () => {
    setAdding(true);
    await addItem(product, qty);
    setAdding(false);
  };

  return (
    <Container py={{ base: 'xl', md: 48 }}>
      <Breadcrumbs mb="xl" fz="sm">
        <Anchor component={Link} to="/">Home</Anchor>
        {mainCategory ? (
          <Anchor component={Link} to={`/products?category=${mainCategory.id}`}>{mainCategory.name}</Anchor>
        ) : (
          <Anchor component={Link} to="/products">Shop</Anchor>
        )}
        <Text fz="sm" c="dimmed" lineClamp={1}>{product.name}</Text>
      </Breadcrumbs>

      <Grid gutter={{ base: 'xl', md: 56 }}>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Paper withBorder radius="xl" style={{ overflow: 'hidden' }}>
            <AspectRatio ratio={1}>
              <ProductImage src={product.image} alt={product.name} iconSize={80} />
            </AspectRatio>
          </Paper>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 6 }}>
          <Stack gap="lg">
            <Stack gap="xs">
              <Group gap="xs">
                {product.categories.map((c) => (
                  <Badge key={c.id} variant="light" component={Link} to={`/products?category=${c.id}`} style={{ cursor: 'pointer' }}>
                    {c.name}
                  </Badge>
                ))}
              </Group>
              <Title order={1} fz={{ base: 28, md: 36 }}>{product.name}</Title>
            </Stack>

            <Group justify="space-between" align="center">
              <PriceText price={product.price} size={28} />
              <StockBadge stock={product.stock} size="lg" />
            </Group>

            <Text c="dimmed" lh={1.7}>{product.description || 'No description available.'}</Text>

            <Divider />

            <Group gap="md" align="stretch">
              {!soldOut && (
                <QuantityInput value={qty} onChange={(v) => setQty(Math.max(1, Math.min(v, product.stock)))} max={product.stock} size="lg" />
              )}
              <Button
                size="lg"
                style={{ flex: 1 }}
                leftSection={<IconShoppingBagPlus size={20} />}
                onClick={handleAdd}
                disabled={soldOut}
                loading={adding}
              >
                {soldOut ? 'Out of stock' : 'Add to cart'}
              </Button>
            </Group>

            <SimpleGrid cols={{ base: 1, xs: 3 }} spacing="sm">
              {[
                [IconTruckDelivery, 'Free delivery'],
                [IconCash, 'Cash on delivery'],
                [IconShieldCheck, 'Quality checked'],
              ].map(([Icon, text]) => (
                <Group key={text} gap="xs" wrap="nowrap">
                  <ThemeIcon variant="light" radius="xl" size="md"><Icon size={16} /></ThemeIcon>
                  <Text fz="sm">{text}</Text>
                </Group>
              ))}
            </SimpleGrid>

            <Tabs defaultValue="details" mt="sm">
              <Tabs.List>
                <Tabs.Tab value="details">Details</Tabs.Tab>
                <Tabs.Tab value="shipping">Shipping</Tabs.Tab>
              </Tabs.List>
              <Tabs.Panel value="details" pt="md">
                <Stack gap={6}>
                  <Text fz="sm"><b>SKU:</b> SL-{String(product.id).padStart(4, '0')}</Text>
                  <Text fz="sm"><b>Category:</b> {product.categories.map((c) => c.name).join(', ') || '—'}</Text>
                  <Text fz="sm"><b>Availability:</b> {soldOut ? 'Out of stock' : `${product.stock} units`}</Text>
                </Stack>
              </Tabs.Panel>
              <Tabs.Panel value="shipping" pt="md">
                <Text fz="sm" c="dimmed">Orders ship within 1–2 business days. Shipping is free and you pay on delivery.</Text>
              </Tabs.Panel>
            </Tabs>
          </Stack>
        </Grid.Col>
      </Grid>

      {related.length > 0 && (
        <Stack mt={80} gap="lg">
          <Title order={2}>You may also like</Title>
          <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }} spacing="lg">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </SimpleGrid>
        </Stack>
      )}
    </Container>
  );
}
