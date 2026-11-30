import { ActionIcon, AspectRatio, Badge, Card, Group, Image, Stack, Text, Tooltip } from '@mantine/core';
import { IconShoppingBagPlus, IconStarFilled } from '@tabler/icons-react';
import { notifications } from '@mantine/notifications';
import { Link } from 'react-router-dom';

import PriceText from './PriceText';
import { useCart } from '../context/CartContext';
import { getCategory } from '../data/products';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const category = getCategory(product.categoryIds[0]);
  const soldOut = product.stock === 0;
  const onSale = product.comparePrice > product.price;

  const handleAdd = () => {
    addItem(product, 1);
    notifications.show({ color: 'teal', title: 'Added to cart', message: product.name });
  };

  return (
    <Card padding="md" h="100%">
      <Card.Section pos="relative" component={Link} to={`/products/${product.id}`}>
        <AspectRatio ratio={1}>
          <Image src={product.image} alt={product.name} style={{ opacity: soldOut ? 0.55 : 1 }} />
        </AspectRatio>
        <Group gap={6} pos="absolute" top={12} left={12}>
          {onSale && <Badge color="amber.5" c="navy.9">Sale</Badge>}
          {soldOut && <Badge color="dark">Sold out</Badge>}
        </Group>
      </Card.Section>

      <Stack gap={6} mt="md" style={{ flex: 1 }}>
        <Group justify="space-between" gap={4}>
          <Text fz="xs" c="dimmed" tt="uppercase" fw={600} lts={0.5}>{category?.name}</Text>
          <Group gap={4}>
            <IconStarFilled size={13} color="#f0ac2d" />
            <Text fz="xs" fw={600}>{product.rating}</Text>
          </Group>
        </Group>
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
          <PriceText price={product.price} comparePrice={product.comparePrice} size="md" />
          <Tooltip label={soldOut ? 'Out of stock' : 'Add to cart'}>
            <ActionIcon size="lg" radius="md" onClick={handleAdd} disabled={soldOut} aria-label="Add to cart">
              <IconShoppingBagPlus size={18} />
            </ActionIcon>
          </Tooltip>
        </Group>
      </Stack>
    </Card>
  );
}
