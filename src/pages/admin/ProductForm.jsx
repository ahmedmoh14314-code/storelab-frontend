import { useEffect, useMemo, useState } from 'react';
import {
  Alert, Anchor, AspectRatio, Button, FileButton, Grid, Group, MultiSelect, NumberInput, Paper, Stack,
  Switch, Text, Textarea, TextInput, Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { IconAlertCircle, IconArrowLeft, IconUpload, IconX } from '@tabler/icons-react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import EmptyBlock from '../../components/EmptyBlock';
import ErrorState from '../../components/ErrorState';
import LoadingState from '../../components/LoadingState';
import ProductImage from '../../components/ProductImage';
import { useApi } from '../../hooks/useApi';
import { toFormErrors } from '../../services/api';
import {
  createProduct, getCategories, getProduct, syncProductCategories, updateProduct,
} from '../../services/catalog';

const MAX_IMAGE_MB = 2;

// API field names → form field names
const FIELD_MAP = { stock_quantity: 'stock', is_active: 'isActive' };

const loadForm = (id) => Promise.all([getCategories(), id ? getProduct(id) : Promise.resolve(null)]);

export default function ProductForm() {
  const { id } = useParams();
  const { data, loading, error, reload } = useApi(() => loadForm(id), [id]);

  if (loading) return <LoadingState />;

  if (error?.status === 404) {
    return <EmptyBlock title="Product not found" description="This product doesn't exist or is inactive." actionLabel="Back to products" actionTo="/admin/products" />;
  }
  if (error) return <ErrorState error={error} onRetry={reload} />;

  const [categories, product] = data;
  return <ProductFormView key={id ?? 'new'} categories={categories} product={product} />;
}

function ProductFormView({ categories, product }) {
  const editing = Boolean(product);
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState(null);

  const form = useForm({
    initialValues: {
      name: product?.name ?? '',
      description: product?.description ?? '',
      price: product?.price ?? '',
      stock: product?.stock ?? 0,
      isActive: product?.isActive ?? true,
      categoryIds: product?.categories.map((c) => String(c.id)) ?? [],
      image: null, // a new File, if the admin picks one
    },
    validate: {
      name: (v) => (v.trim() ? null : 'Name is required'),
      price: (v) => (Number(v) > 0 ? null : 'Price must be greater than 0'),
      stock: (v) => (Number.isInteger(Number(v)) && Number(v) >= 0 ? null : 'Stock must be 0 or more'),
      image: (f) => (f && f.size > MAX_IMAGE_MB * 1024 * 1024 ? `Image must be under ${MAX_IMAGE_MB} MB` : null),
    },
  });

  // Preview: the newly picked file, otherwise the current image.
  const pickedFile = form.values.image;
  const preview = useMemo(() => (pickedFile ? URL.createObjectURL(pickedFile) : null), [pickedFile]);
  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview]);

  const handleSubmit = async (values) => {
    setSaving(true);
    setServerError(null);
    try {
      const saved = editing ? await updateProduct(product.id, values) : await createProduct(values);
      await syncProductCategories(saved.id, values.categoryIds.map(Number));
      notifications.show({ color: 'teal', title: editing ? 'Product updated' : 'Product created', message: saved.name });
      navigate('/admin/products');
    } catch (err) {
      const fieldErrors = Object.fromEntries(
        Object.entries(toFormErrors(err)).map(([k, v]) => [FIELD_MAP[k] ?? k, v]),
      );
      form.setErrors(fieldErrors);
      setServerError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Anchor component={Link} to="/admin/products" fz="sm" fw={600}>
        <Group gap={4}><IconArrowLeft size={14} /> Back to products</Group>
      </Anchor>
      <Group justify="space-between" mt="sm" mb="xl">
        <Title order={2}>{editing ? 'Edit product' : 'Add product'}</Title>
        <Group gap="sm">
          <Button component={Link} to="/admin/products" variant="default">Cancel</Button>
          <Button type="submit" loading={saving}>{editing ? 'Save changes' : 'Create product'}</Button>
        </Group>
      </Group>

      {serverError && (
        <Alert color="red" variant="light" icon={<IconAlertCircle size={16} />} mb="lg">{serverError}</Alert>
      )}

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
                <Grid.Col span={{ base: 12, sm: 6 }}>
                  <NumberInput label="Price" prefix="$" min={0} decimalScale={2} withAsterisk {...form.getInputProps('price')} />
                </Grid.Col>
                <Grid.Col span={{ base: 12, sm: 6 }}>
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
              <Paper withBorder radius="md" mb="md" style={{ overflow: 'hidden' }}>
                <AspectRatio ratio={1}>
                  <ProductImage src={preview ?? product?.image} alt="Preview" iconSize={36} />
                </AspectRatio>
              </Paper>
              <Group gap="xs">
                <FileButton onChange={(file) => form.setFieldValue('image', file)} accept="image/png,image/jpeg,image/webp">
                  {(props) => (
                    <Button {...props} variant="light" leftSection={<IconUpload size={16} />} style={{ flex: 1 }}>
                      {product?.image || pickedFile ? 'Change image' : 'Upload image'}
                    </Button>
                  )}
                </FileButton>
                {pickedFile && (
                  <Button variant="subtle" color="gray" onClick={() => form.setFieldValue('image', null)} leftSection={<IconX size={14} />}>
                    Undo
                  </Button>
                )}
              </Group>
              <Text fz="xs" c={form.errors.image ? 'red' : 'dimmed'} mt={6}>
                {form.errors.image ?? (pickedFile ? pickedFile.name : `JPG, PNG or WEBP · up to ${MAX_IMAGE_MB} MB`)}
              </Text>
            </Paper>

            <Paper withBorder p="lg">
              <Title order={4} mb="md">Organization</Title>
              <Stack gap="md">
                <MultiSelect
                  label="Categories"
                  placeholder="Select categories"
                  data={categories.map((c) => ({ value: String(c.id), label: c.name }))}
                  searchable
                  {...form.getInputProps('categoryIds')}
                />
                <Switch
                  label="Visible in store"
                  description="Inactive products are hidden from the store and this panel."
                  {...form.getInputProps('isActive', { type: 'checkbox' })}
                />
              </Stack>
            </Paper>
          </Stack>
        </Grid.Col>
      </Grid>
    </form>
  );
}
