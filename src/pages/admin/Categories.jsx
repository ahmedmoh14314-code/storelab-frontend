import { useState } from 'react';
import {
  Avatar, Box, Button, Card, Group, Modal, MultiSelect, SimpleGrid, Skeleton, Stack, Text, TextInput,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { IconLink, IconPlus } from '@tabler/icons-react';

import ErrorState from '../../components/ErrorState';
import PageHeader from '../../components/PageHeader';
import ProductImage from '../../components/ProductImage';
import { categoryImage } from '../../data/media';
import { useApi } from '../../hooks/useApi';
import { toFormErrors } from '../../services/api';
import { createCategory, getCategories, getProducts, syncProductCategories } from '../../services/catalog';
import { plural } from '../../utils/format';

const loadData = () => Promise.all([getCategories(), getProducts()]);
const inCategory = (product, categoryId) => product.categories.some((c) => c.id === categoryId);

function CreateCategoryModal({ opened, onClose, onCreated }) {
  const [saving, setSaving] = useState(false);
  const form = useForm({
    initialValues: { name: '' },
    validate: { name: (v) => (v.trim() ? null : 'Name is required') },
  });

  const handleClose = () => {
    form.reset();
    onClose();
  };

  const handleSubmit = async ({ name }) => {
    setSaving(true);
    try {
      const category = await createCategory(name.trim());
      notifications.show({ color: 'teal', title: 'Category created', message: category.name });
      onCreated();
      handleClose();
    } catch (error) {
      form.setErrors({ name: toFormErrors(error).name ?? error.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal opened={opened} onClose={handleClose} title={<Text fw={700}>New category</Text>} centered>
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="md">
          <TextInput label="Name" placeholder="e.g. Kitchen" withAsterisk data-autofocus {...form.getInputProps('name')} />
          <Group justify="flex-end">
            <Button variant="default" onClick={handleClose}>Cancel</Button>
            <Button type="submit" loading={saving}>Create category</Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}

// Links products to a category by syncing each changed product's category list.
function ManageProductsModal({ category, products, onClose, onSaved }) {
  const initial = products.filter((p) => inCategory(p, category.id)).map((p) => String(p.id));
  const [selected, setSelected] = useState(initial);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const changed = products.filter((p) => inCategory(p, category.id) !== selected.includes(String(p.id)));
      await Promise.all(
        changed.map((p) => {
          const ids = p.categories.map((c) => c.id).filter((cid) => cid !== category.id);
          if (selected.includes(String(p.id))) ids.push(category.id);
          return syncProductCategories(p.id, ids);
        }),
      );
      notifications.show({ color: 'teal', title: 'Category updated', message: `${plural(selected.length, 'product')} in ${category.name}` });
      onSaved();
      onClose();
    } catch (error) {
      notifications.show({ color: 'red', title: 'Could not save', message: error.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal opened onClose={onClose} title={<Text fw={700}>Products in {category.name}</Text>} centered size="lg">
      <Stack gap="md">
        <Text fz="sm" c="dimmed">Choose which products belong to this category. A product can be in several categories.</Text>
        <MultiSelect
          data={products.map((p) => ({ value: String(p.id), label: p.name }))}
          value={selected}
          onChange={setSelected}
          searchable
          placeholder="Search products"
          maxDropdownHeight={240}
        />
        <Group justify="flex-end">
          <Button variant="default" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave} loading={saving}>Save</Button>
        </Group>
      </Stack>
    </Modal>
  );
}

export default function Categories() {
  const { data, loading, error, reload } = useApi(loadData);
  const [categories = [], products = []] = data ?? [];
  const [createOpen, setCreateOpen] = useState(false);
  const [managing, setManaging] = useState(null);

  return (
    <>
      <PageHeader
        title="Categories"
        description="Organize your catalog and link products to categories."
        actions={<Button leftSection={<IconPlus size={16} />} onClick={() => setCreateOpen(true)}>New category</Button>}
      />

      {error && <ErrorState error={error} onRetry={reload} />}

      {loading ? (
        <SimpleGrid cols={{ base: 1, sm: 2, xl: 3 }} spacing="lg">
          {[1, 2, 3].map((i) => <Skeleton key={i} h={260} radius="lg" />)}
        </SimpleGrid>
      ) : (
        <SimpleGrid cols={{ base: 1, sm: 2, xl: 3 }} spacing="lg">
          {categories.map((c) => {
            const items = products.filter((p) => inCategory(p, c.id));
            return (
              <Card key={c.id} padding="lg">
                <Card.Section>
                  <Box h={140}><ProductImage src={categoryImage(c.id, products)} alt={c.name} h="100%" /></Box>
                </Card.Section>
                <Stack gap="sm" mt="md">
                  <Group justify="space-between">
                    <Text fw={700} fz="lg">{c.name}</Text>
                    <Text fz="sm" c="dimmed">{plural(items.length, 'product')}</Text>
                  </Group>
                  <Group justify="space-between" mt="xs">
                    <Avatar.Group>
                      {items.slice(0, 4).map((p) => <Avatar key={p.id} src={p.image} radius="xl" size="sm" />)}
                      {items.length > 4 && <Avatar radius="xl" size="sm">+{items.length - 4}</Avatar>}
                    </Avatar.Group>
                    <Button variant="light" size="xs" leftSection={<IconLink size={14} />} onClick={() => setManaging(c)}>
                      Manage products
                    </Button>
                  </Group>
                </Stack>
              </Card>
            );
          })}
        </SimpleGrid>
      )}

      <CreateCategoryModal opened={createOpen} onClose={() => setCreateOpen(false)} onCreated={reload} />
      {managing && (
        <ManageProductsModal
          key={managing.id}
          category={managing}
          products={products}
          onClose={() => setManaging(null)}
          onSaved={reload}
        />
      )}
    </>
  );
}
