import {
  Anchor, AspectRatio, Badge, Box, Button, Container, Grid, Group, Image,
  Paper, SimpleGrid, Skeleton, Stack, Text, ThemeIcon, Title,
} from '@mantine/core';
import {
  IconArrowRight, IconCash, IconHeadset, IconLock, IconTruckDelivery,
} from '@tabler/icons-react';
import { Link } from 'react-router-dom';

import ErrorState from '../../components/ErrorState';
import ProductCard from '../../components/ProductCard';
import ProductGridSkeleton from '../../components/ProductGridSkeleton';
import ProductImage from '../../components/ProductImage';
import { categoryImage } from '../../data/media';
import { useApi } from '../../hooks/useApi';
import { getCategories, getProducts } from '../../services/catalog';
import { plural } from '../../utils/format';

const PERKS = [
  { icon: IconTruckDelivery, title: 'Free shipping', text: 'On every single order' },
  { icon: IconCash, title: 'Cash on delivery', text: 'Pay when your order arrives' },
  { icon: IconLock, title: 'Secure account', text: 'Your data is always protected' },
  { icon: IconHeadset, title: 'Friendly support', text: 'We reply within 24 hours' },
];

const loadHome = () => Promise.all([getProducts(), getCategories()]);

function SectionTitle({ eyebrow, title, link }) {
  return (
    <Group justify="space-between" align="flex-end" mb="lg">
      <Stack gap={2}>
        <Text c="amber.7" fw={700} fz="xs" tt="uppercase" lts={1}>{eyebrow}</Text>
        <Title order={2}>{title}</Title>
      </Stack>
      {link && (
        <Anchor component={Link} to={link} fw={600} fz="sm">
          <Group gap={4}>View all <IconArrowRight size={16} /></Group>
        </Anchor>
      )}
    </Group>
  );
}

function HeroImage({ src, h }) {
  return (
    <Box h={h} style={{ borderRadius: 'var(--mantine-radius-lg)', overflow: 'hidden' }}>
      {src ? <Image src={src} h="100%" alt="" /> : <Skeleton h="100%" />}
    </Box>
  );
}

function Hero({ productCount, categoryCount, images }) {
  return (
    <Box bg="navy.9" c="white" style={{ overflow: 'hidden' }}>
      <Container py={{ base: 48, md: 80 }}>
        <Grid align="center" gutter={{ base: 'xl', md: 56 }}>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Stack gap="lg">
              <Badge color="amber.5" c="navy.9" size="lg" w="fit-content">New season collection</Badge>
              <Title c="white" fz={{ base: 36, sm: 48, lg: 56 }} lh={1.08}>
                Everyday essentials, <Text span inherit c="amber.4">beautifully made.</Text>
              </Title>
              <Text fz="lg" c="gray.4" maw={480}>
                Discover headphones, watches, sneakers and home pieces picked for quality, comfort and design.
              </Text>
              <Group>
                <Button component={Link} to="/products" size="lg" color="amber.5" c="navy.9" rightSection={<IconArrowRight size={18} />}>
                  Shop now
                </Button>
                <Button component={Link} to="/register" size="lg" variant="outline" color="gray.0">
                  Create account
                </Button>
              </Group>
              <Group gap="xl" mt="sm">
                {[[productCount, 'Products'], [categoryCount, 'Categories'], ['Free', 'Shipping']].map(([v, l]) => (
                  <Stack key={l} gap={0}>
                    <Text fw={800} fz={24} ff="heading">{v ?? '—'}</Text>
                    <Text fz="sm" c="gray.5">{l}</Text>
                  </Stack>
                ))}
              </Group>
            </Stack>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6 }} visibleFrom="sm">
            <SimpleGrid cols={2} spacing="md">
              <Stack gap="md">
                <HeroImage src={images[0]} h={260} />
                <HeroImage src={images[1]} h={180} />
              </Stack>
              <Stack gap="md" pt={48}>
                <HeroImage src={images[2]} h={180} />
                <HeroImage src={images[3]} h={260} />
              </Stack>
            </SimpleGrid>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}

function CategoryTiles({ categories, products }) {
  const countFor = (id) => products.filter((p) => p.categories.some((c) => c.id === id)).length;

  return (
    <section>
      <SectionTitle eyebrow="Browse" title="Shop by category" link="/products" />
      <SimpleGrid cols={{ base: 2, sm: 3, lg: 6 }} spacing="md">
        {categories.map((c) => (
          <Paper key={c.id} component={Link} to={`/products?category=${c.id}`} radius="lg" style={{ overflow: 'hidden', textDecoration: 'none' }}>
            <AspectRatio ratio={4 / 5} pos="relative">
              <ProductImage src={categoryImage(c.id, products)} alt={c.name} />
              <Stack
                justify="flex-end"
                p="md"
                gap={0}
                pos="absolute"
                style={{ inset: 0, background: 'linear-gradient(to top, rgba(10,20,40,0.85), rgba(10,20,40,0) 60%)' }}
              >
                <Text c="white" fw={700}>{c.name}</Text>
                <Text c="gray.3" fz="xs">{plural(countFor(c.id), 'product')}</Text>
              </Stack>
            </AspectRatio>
          </Paper>
        ))}
      </SimpleGrid>
    </section>
  );
}

function PromoBanner({ product }) {
  return (
    <Paper radius="xl" bg="amber.1" p={{ base: 'xl', md: 48 }} style={{ overflow: 'hidden' }}>
      <Grid align="center" gutter="xl">
        <Grid.Col span={{ base: 12, sm: 7 }}>
          <Stack gap="md">
            <Text c="amber.8" fw={700} fz="xs" tt="uppercase" lts={1}>Spotlight</Text>
            <Title order={2} fz={{ base: 28, md: 36 }}>Meet the {product.name}</Title>
            <Text c="dimmed" maw={460}>{product.description}</Text>
            <Button component={Link} to={`/products/${product.id}`} w="fit-content" size="md" rightSection={<IconArrowRight size={16} />}>
              View product
            </Button>
          </Stack>
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 5 }}>
          <Box h={{ base: 220, md: 280 }} style={{ borderRadius: 'var(--mantine-radius-lg)', overflow: 'hidden' }}>
            <ProductImage src={product.image} alt={product.name} h="100%" />
          </Box>
        </Grid.Col>
      </Grid>
    </Paper>
  );
}

export default function Home() {
  const { data, loading, error, reload } = useApi(loadHome);
  const [products = [], categories = []] = data ?? [];

  // Products that have an image look best on the home page.
  const featured = [...products].sort((a, b) => Number(Boolean(b.image)) - Number(Boolean(a.image))).slice(0, 8);
  const spotlight = products.find((p) => p.name === 'Pulse Smartwatch') ?? featured[0];
  const heroImages = featured.filter((p) => p.image).slice(0, 4).map((p) => p.image);

  return (
    <>
      <Hero
        productCount={data ? products.length : null}
        categoryCount={data ? categories.length : null}
        images={heroImages}
      />
      <Container py={{ base: 40, md: 64 }}>
        <Stack gap={64}>
          <SimpleGrid cols={{ base: 1, xs: 2, md: 4 }} spacing="md">
            {PERKS.map(({ icon: Icon, title, text }) => (
              <Paper key={title} withBorder p="md">
                <Group wrap="nowrap">
                  <ThemeIcon size={44} radius="md" variant="light"><Icon size={22} /></ThemeIcon>
                  <Stack gap={0}>
                    <Text fw={700}>{title}</Text>
                    <Text fz="sm" c="dimmed">{text}</Text>
                  </Stack>
                </Group>
              </Paper>
            ))}
          </SimpleGrid>

          {error && <ErrorState error={error} onRetry={reload} />}

          {loading ? (
            <SimpleGrid cols={{ base: 2, sm: 3, lg: 6 }} spacing="md">
              {Array.from({ length: 6 }, (_, i) => <Skeleton key={i} h={220} radius="lg" />)}
            </SimpleGrid>
          ) : (
            categories.length > 0 && <CategoryTiles categories={categories} products={products} />
          )}

          <section>
            <SectionTitle eyebrow="Hand-picked" title="Featured products" link="/products" />
            {loading ? (
              <ProductGridSkeleton count={4} cols={{ base: 1, xs: 2, md: 3, lg: 4 }} />
            ) : (
              <SimpleGrid cols={{ base: 1, xs: 2, md: 3, lg: 4 }} spacing="lg">
                {featured.map((p) => <ProductCard key={p.id} product={p} />)}
              </SimpleGrid>
            )}
          </section>

          {spotlight && <PromoBanner product={spotlight} />}
        </Stack>
      </Container>
    </>
  );
}
