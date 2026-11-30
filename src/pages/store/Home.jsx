import {
  Anchor, AspectRatio, BackgroundImage, Badge, Box, Button, Container, Grid, Group, Image,
  Paper, SimpleGrid, Stack, Text, ThemeIcon, Title,
} from '@mantine/core';
import {
  IconArrowRight, IconHeadset, IconLock, IconRotateClockwise, IconTruckDelivery,
} from '@tabler/icons-react';
import { Link } from 'react-router-dom';

import ProductCard from '../../components/ProductCard';
import { categories, products, productsInCategory } from '../../data/products';

const PERKS = [
  { icon: IconTruckDelivery, title: 'Free shipping', text: 'On every order over $100' },
  { icon: IconRotateClockwise, title: 'Easy returns', text: '30 days, no questions asked' },
  { icon: IconLock, title: 'Secure payment', text: 'Your data is always protected' },
  { icon: IconHeadset, title: 'Friendly support', text: 'We reply within 24 hours' },
];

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

function Hero() {
  return (
    <Box bg="navy.9" c="white" style={{ overflow: 'hidden' }}>
      <Container py={{ base: 48, md: 80 }}>
        <Grid align="center" gutter={{ base: 'xl', md: 56 }}>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Stack gap="lg">
              <Badge color="amber.5" c="navy.9" size="lg" w="fit-content">New season · Up to 30% off</Badge>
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
                <Button component={Link} to="/products?category=1" size="lg" variant="outline" color="gray.0">
                  Explore audio
                </Button>
              </Group>
              <Group gap="xl" mt="sm">
                {[['2k+', 'Happy customers'], ['4.8', 'Average rating'], ['48h', 'Fast delivery']].map(([v, l]) => (
                  <Stack key={l} gap={0}>
                    <Text fw={800} fz={24} ff="heading">{v}</Text>
                    <Text fz="sm" c="gray.5">{l}</Text>
                  </Stack>
                ))}
              </Group>
            </Stack>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 6 }} visibleFrom="sm">
            <SimpleGrid cols={2} spacing="md">
              <Stack gap="md">
                <Image src={products[0].image} radius="lg" h={260} alt="" />
                <Image src={products[4].image} radius="lg" h={180} alt="" />
              </Stack>
              <Stack gap="md" pt={48}>
                <Image src={products[1].image} radius="lg" h={180} alt="" />
                <Image src={products[2].image} radius="lg" h={260} alt="" />
              </Stack>
            </SimpleGrid>
          </Grid.Col>
        </Grid>
      </Container>
    </Box>
  );
}

function Categories() {
  return (
    <section>
      <SectionTitle eyebrow="Browse" title="Shop by category" link="/products" />
      <SimpleGrid cols={{ base: 2, sm: 3, lg: 6 }} spacing="md">
        {categories.map((c) => (
          <Paper key={c.id} component={Link} to={`/products?category=${c.id}`} radius="lg" style={{ overflow: 'hidden', textDecoration: 'none' }}>
            <AspectRatio ratio={4 / 5}>
              <BackgroundImage src={c.image}>
                <Stack
                  justify="flex-end"
                  h="100%"
                  p="md"
                  gap={0}
                  style={{ background: 'linear-gradient(to top, rgba(10,20,40,0.85), rgba(10,20,40,0) 60%)' }}
                >
                  <Text c="white" fw={700}>{c.name}</Text>
                  <Text c="gray.3" fz="xs">{productsInCategory(c.id).length} {productsInCategory(c.id).length === 1 ? "product" : "products"}</Text>
                </Stack>
              </BackgroundImage>
            </AspectRatio>
          </Paper>
        ))}
      </SimpleGrid>
    </section>
  );
}

function PromoBanner() {
  const product = products[5];
  return (
    <Paper radius="xl" bg="amber.1" p={{ base: 'xl', md: 48 }} style={{ overflow: 'hidden' }}>
      <Grid align="center" gutter="xl">
        <Grid.Col span={{ base: 12, sm: 7 }}>
          <Stack gap="md">
            <Text c="amber.8" fw={700} fz="xs" tt="uppercase" lts={1}>Limited offer</Text>
            <Title order={2} fz={{ base: 28, md: 36 }}>Save $50 on the {product.name}</Title>
            <Text c="dimmed" maw={460}>{product.description}</Text>
            <Button component={Link} to={`/products/${product.id}`} w="fit-content" size="md" rightSection={<IconArrowRight size={16} />}>
              Get the deal
            </Button>
          </Stack>
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 5 }}>
          <Image src={product.image} radius="lg" h={{ base: 220, md: 280 }} alt={product.name} />
        </Grid.Col>
      </Grid>
    </Paper>
  );
}

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 8);

  return (
    <>
      <Hero />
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

          <Categories />

          <section>
            <SectionTitle eyebrow="Hand-picked" title="Featured products" link="/products" />
            <SimpleGrid cols={{ base: 1, xs: 2, md: 3, lg: 4 }} spacing="lg">
              {featured.map((p) => <ProductCard key={p.id} product={p} />)}
            </SimpleGrid>
          </section>

          <PromoBanner />
        </Stack>
      </Container>
    </>
  );
}
