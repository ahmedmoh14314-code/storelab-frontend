import {
  Anchor, AspectRatio, Button, Center, Grid, Group, Image, MultiSelect, NumberInput, Paper, Stack,
  Switch, Text, Textarea, TextInput, Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconArrowLeft, IconPhoto } from '@tabler/icons-react';
import { Link, useParams } from 'react-router-dom';

import EmptyBlock from '../../components/EmptyBlock';
import { categories, getProduct } from '../../data/products';

const EMPTY = { name: '', description: '', price: '', comparePrice: '', stock: 0, categoryIds: [], image: '', featured: false };

export default function ProductForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const product = editing ? getProduct(id) : null;

  const form = useForm({
    initialValues: product
      ? { ...EMPTY, ...product, categoryIds: product.categoryIds.map(String), comparePrice: product.comparePrice ?? '' }
      : EMPTY,
    validate: {
      name: (v) => (v.trim() ? null : 'Name is required'),
      price: (v) => (v > 0 ? null : 'Price must be greater than 0'),
      stock: (v) => (v >= 0 ? null : 'Stock cannot be negative'),
      categoryIds: (v) => (v.length ? null : 'Pick at least one category'),
    },
  });

  if (editing && !product) {
    return <EmptyBlock title="Product not found" description="This product doesn't exist." actionLabel="Back to products" actionTo="/admin/products" />;
  }

  // UI only: send to the create/update endpoint later.
  const handleSubmit = () => {};

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Anchor component={Link} to="/admin/products" fz="sm" fw={600}>
        <Group gap={4}><IconArrowLeft size={14} /> Back to products</Group>
      </Anchor>
      <Group justify="space-between" mt="sm" mb="xl">
        <Title order={2}>{editing ? 'Edit product' : 'Add product'}</Title>
        <Group gap="sm">
          <Button component={Link} to="/admin/products" variant="default">Cancel</Button>
          <Button type="submit">{editing ? 'Save changes' : 'Create product'}</Button>
        </Group>
      </Group>

      <Grid gutter="lg">
        <Grid.Col span={{ base: 12, md: 8 }}>
          <Stack gap="lg">
            <Paper withBorder p="lg">
              <Title order={4} mb="md">General</Title>
              <Stack gap="md">
                <TextInput label="Product name" placeholder="e.g. Aurora Wireless Headphones" withAsterisk {...form.getInputProps('name')} />
                <Textarea label="Description" placeholder="Describe the product..." autosize minRows={4} {...form.getInputProps('description')} />
              </Stack>
            </Paper>

            <Paper withBorder p="lg">
              <Title order={4} mb="md">Pricing & inventory</Title>
              <Grid>
                <Grid.Col span={{ base: 12, sm: 4 }}>
                  <NumberInput label="Price" prefix="$" min={0} decimalScale={2} withAsterisk {...form.getInputProps('price')} />
                </Grid.Col>
                <Grid.Col span={{ base: 12, sm: 4 }}>
                  <NumberInput label="Compare-at price" prefix="$" min={0} decimalScale={2} description="Shown as a sale" {...form.getInputProps('comparePrice')} />
                </Grid.Col>
                <Grid.Col span={{ base: 12, sm: 4 }}>
                  <NumberInput label="Stock quantity" min={0} allowDecimal={false} withAsterisk {...form.getInputProps('stock')} />
                </Grid.Col>
              </Grid>
            </Paper>
          </Stack>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 4 }}>
          <Stack gap="lg">
            <Paper withBorder p="lg">
              <Title order={4} mb="md">Image</Title>
              <Paper withBorder radius="md" mb="md" style={{ overflow: 'hidden' }} bg="gray.0">
                <AspectRatio ratio={1}>
                  {form.values.image ? (
                    <Image src={form.values.image} alt="Preview" />
                  ) : (
                    <Center>
                      <Stack align="center" gap={4} c="dimmed">
                        <IconPhoto size={36} stroke={1.3} />
                        <Text fz="sm">No image yet</Text>
                      </Stack>
                    </Center>
                  )}
                </AspectRatio>
              </Paper>
              <TextInput label="Image URL" placeholder="https://..." {...form.getInputProps('image')} />
            </Paper>

            <Paper withBorder p="lg">
              <Title order={4} mb="md">Organization</Title>
              <Stack gap="md">
                <MultiSelect
                  label="Categories"
                  placeholder="Select categories"
                  data={categories.map((c) => ({ value: String(c.id), label: c.name }))}
                  withAsterisk
                  searchable
                  {...form.getInputProps('categoryIds')}
                />
                <Switch label="Featured on home page" {...form.getInputProps('featured', { type: 'checkbox' })} />
              </Stack>
            </Paper>
          </Stack>
        </Grid.Col>
      </Grid>
    </form>
  );
}
