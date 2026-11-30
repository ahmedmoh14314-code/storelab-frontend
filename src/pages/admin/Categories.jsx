import { useState } from 'react';
import {
  Avatar, Button, Card, Group, Image, Modal, MultiSelect, SimpleGrid, Stack, Text, Textarea, TextInput,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconLink, IconPlus } from '@tabler/icons-react';

import PageHeader from '../../components/PageHeader';
import { categories, products, productsInCategory } from '../../data/products';

function CreateCategoryModal({ opened, onClose }) {
  const form = useForm({
    initialValues: { name: '', description: '' },
    validate: { name: (v) => (v.trim() ? null : 'Name is required') },
  });

  // UI only: send to the create-category endpoint later.
  const handleSubmit = () => {
    form.reset();
    onClose();
  };

  return (
    <Modal opened={opened} onClose={onClose} title={<Text fw={700}>New category</Text>} centered>
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap="md">
          <TextInput label="Name" placeholder="e.g. Kitchen" withAsterisk data-autofocus {...form.getInputProps('name')} />
          <Textarea label="Description" placeholder="Short description (optional)" autosize minRows={2} {...form.getInputProps('description')} />
          <Group justify="flex-end">
            <Button variant="default" onClick={onClose}>Cancel</Button>
            <Button type="submit">Create category</Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}

function ManageProductsModal({ category, onClose }) {
  const [selected, setSelected] = useState([]);
  const [lastId, setLastId] = useState(null);

  // Reset the selection whenever a different category is opened.
  if (category && category.id !== lastId) {
    setLastId(category.id);
    setSelected(productsInCategory(category.id).map((p) => String(p.id)));
  }

  return (
    <Modal opened={Boolean(category)} onClose={onClose} title={<Text fw={700}>Products in {category?.name}</Text>} centered size="lg">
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
          {/* UI only: sync associations with the API later. */}
          <Button onClick={onClose}>Save</Button>
        </Group>
      </Stack>
    </Modal>
  );
}

export default function Categories() {
  const [createOpen, setCreateOpen] = useState(false);
  const [managing, setManaging] = useState(null);

  return (
    <>
      <PageHeader
        title="Categories"
        description="Organize your catalog and link products to categories."
        actions={<Button leftSection={<IconPlus size={16} />} onClick={() => setCreateOpen(true)}>New category</Button>}
      />

      <SimpleGrid cols={{ base: 1, sm: 2, xl: 3 }} spacing="lg">
        {categories.map((c) => {
          const items = productsInCategory(c.id);
          return (
            <Card key={c.id} padding="lg">
              <Card.Section>
                <Image src={c.image} h={140} alt={c.name} />
              </Card.Section>
              <Stack gap="sm" mt="md">
                <Group justify="space-between">
                  <Text fw={700} fz="lg">{c.name}</Text>
                  <Text fz="sm" c="dimmed">{items.length} {items.length === 1 ? "product" : "products"}</Text>
                </Group>
                <Text fz="sm" c="dimmed">{c.description}</Text>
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

      <CreateCategoryModal opened={createOpen} onClose={() => setCreateOpen(false)} />
      <ManageProductsModal category={managing} onClose={() => setManaging(null)} />
    </>
  );
}
