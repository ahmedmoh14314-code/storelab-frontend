import { useState } from 'react';
import {
  Anchor, AspectRatio, Badge, Breadcrumbs, Button, Container, Divider, Grid, Group, Image,
  Paper, Rating, SimpleGrid, Stack, Tabs, Text, ThemeIcon, Title,
} from '@mantine/core';
import { notifications } from '@mantine/notifications';
import {
  IconPackageOff, IconRotateClockwise, IconShieldCheck, IconShoppingBagPlus, IconTruckDelivery,
} from '@tabler/icons-react';
import { Link, useParams } from 'react-router-dom';

import EmptyBlock from '../../components/EmptyBlock';
import PriceText from '../../components/PriceText';
import ProductCard from '../../components/ProductCard';
import QuantityInput from '../../components/QuantityInput';
import StockBadge from '../../components/StockBadge';
import { useCart } from '../../context/CartContext';
import { getCategory, getProduct, products } from '../../data/products';

export default function ProductDetails() {
  const { id } = useParams();
  const product = getProduct(id);
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  if (!product) {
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

  const category = getCategory(product.categoryIds[0]);
  const soldOut = product.stock === 0;
  const related = products
    .filter((p) => p.id !== product.id && p.categoryIds.some((c) => product.categoryIds.includes(c)))
    .slice(0, 4);

  const handleAdd = () => {
    addItem(product, qty);
    notifications.show({ color: 'teal', title: 'Added to cart', message: `${qty} × ${product.name}` });
  };

  return (
    <Container py={{ base: 'xl', md: 48 }}>
      <Breadcrumbs mb="xl" fz="sm">
        <Anchor component={Link} to="/">Home</Anchor>
        <Anchor component={Link} to={`/products?category=${category.id}`}>{category.name}</Anchor>
        <Text fz="sm" c="dimmed" lineClamp={1}>{product.name}</Text>
      </Breadcrumbs>

      <Grid gutter={{ base: 'xl', md: 56 }}>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Paper withBorder radius="xl" style={{ overflow: 'hidden' }}>
            <AspectRatio ratio={1}>
              <Image src={product.image} alt={product.name} />
            </AspectRatio>
          </Paper>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 6 }}>
          <Stack gap="lg">
            <Stack gap="xs">
              <Group gap="xs">
                {product.categoryIds.map((cid) => (
                  <Badge key={cid} variant="light">{getCategory(cid).name}</Badge>
                ))}
              </Group>
              <Title order={1} fz={{ base: 28, md: 36 }}>{product.name}</Title>
              <Group gap="xs">
                <Rating value={product.rating} fractions={10} readOnly size="sm" />
                <Text fz="sm" c="dimmed">{product.rating} · {product.reviews} reviews</Text>
              </Group>
            </Stack>

            <Group justify="space-between" align="center">
              <PriceText price={product.price} comparePrice={product.comparePrice} size={28} />
              <StockBadge stock={product.stock} size="lg" />
            </Group>

            <Text c="dimmed" lh={1.7}>{product.description}</Text>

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
              >
                {soldOut ? 'Out of stock' : 'Add to cart'}
              </Button>
            </Group>

            <SimpleGrid cols={{ base: 1, xs: 3 }} spacing="sm">
              {[
                [IconTruckDelivery, 'Free delivery over $100'],
                [IconRotateClockwise, '30-day returns'],
                [IconShieldCheck, '1-year warranty'],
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
                  <Text fz="sm"><b>Category:</b> {product.categoryIds.map((c) => getCategory(c).name).join(', ')}</Text>
                  <Text fz="sm"><b>Availability:</b> {soldOut ? 'Out of stock' : `${product.stock} units`}</Text>
                </Stack>
              </Tabs.Panel>
              <Tabs.Panel value="shipping" pt="md">
                <Text fz="sm" c="dimmed">Orders ship within 1–2 business days. Standard delivery takes 3–5 business days.</Text>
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
