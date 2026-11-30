import { useState } from 'react';
import { ActionIcon, AspectRatio, Badge, Card, Group, Stack, Text, Tooltip } from '@mantine/core';
import { IconShoppingBagPlus } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

import PriceText from './PriceText';
import ProductImage from './ProductImage';
import { LOW_STOCK } from './StockBadge';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [adding, setAdding] = useState(false);
  const soldOut = product.stock === 0;
  const lowStock = !soldOut && product.stock <= LOW_STOCK;

  const handleAdd = async () => {
    setAdding(true);
    await addItem(product, 1);
    setAdding(false);
  };

  return (
    <Card padding="md" h="100%">
      <Card.Section pos="relative" component={Link} to={`/products/${product.id}`}>
        <AspectRatio ratio={1}>
          <ProductImage src={product.image} alt={product.name} style={{ opacity: soldOut ? 0.55 : 1 }} />
        </AspectRatio>
        <Group gap={6} pos="absolute" top={12} left={12}>
          {soldOut && <Badge color="dark">Sold out</Badge>}
          {lowStock && <Badge color="amber.5" c="navy.9">Only {product.stock} left</Badge>}
        </Group>
      </Card.Section>

      <Stack gap={6} mt="md" style={{ flex: 1 }}>
        <Text fz="xs" c="dimmed" tt="uppercase" fw={600} lts={0.5} lineClamp={1}>
          {product.categories[0]?.name ?? 'General'}
        </Text>
        <Text
          component={Link}
          to={`/products/${product.id}`}
          fw={600}
          lineClamp={1}
          c="navy.9"
          style={{ textDecoration: 'none' }}
        >
          {product.name}
        </Text>
        <Group justify="space-between" mt="auto" pt={4}>
          <PriceText price={product.price} size="md" />
          <Tooltip label={soldOut ? 'Out of stock' : 'Add to cart'}>
            <ActionIcon size="lg" radius="md" onClick={handleAdd} disabled={soldOut} loading={adding} aria-label="Add to cart">
              <IconShoppingBagPlus size={18} />
            </ActionIcon>
          </Tooltip>
        </Group>
      </Stack>
    </Card>
  );
}
