import { useState } from 'react';
import {
  ActionIcon, Badge, Button, Group, Image, Paper, Select, Stack, Table, Text, TextInput, Tooltip,
} from '@mantine/core';
import { IconEdit, IconExternalLink, IconPlus, IconSearch } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

import PageHeader from '../../components/PageHeader';
import StockBadge from '../../components/StockBadge';
import { categories, getCategory, products } from '../../data/products';
import { formatPrice } from '../../utils/format';

export default function AdminProducts() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(null);

  const visible = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (!category || p.categoryIds.includes(Number(category))),
  );

  return (
    <>
      <PageHeader
        title="Products"
        description={`${products.length} products in your catalog`}
        actions={<Button component={Link} to="/admin/products/new" leftSection={<IconPlus size={16} />}>Add product</Button>}
      />

      <Paper withBorder p="md">
        <Group mb="md" gap="sm">
          <TextInput placeholder="Search products..." leftSection={<IconSearch size={16} />} value={search} onChange={(e) => setSearch(e.currentTarget.value)} style={{ flex: 1 }} maw={320} />
          <Select placeholder="All categories" data={categories.map((c) => ({ value: String(c.id), label: c.name }))} value={category} onChange={setCategory} clearable w={200} />
        </Group>

        <Table.ScrollContainer minWidth={760}>
          <Table verticalSpacing="sm" highlightOnHover>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Product</Table.Th><Table.Th>Categories</Table.Th><Table.Th>Price</Table.Th>
                <Table.Th>Stock</Table.Th><Table.Th>Status</Table.Th><Table.Th ta="right">Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {visible.map((p) => (
                <Table.Tr key={p.id}>
                  <Table.Td>
                    <Group gap="sm" wrap="nowrap">
                      <Image src={p.image} w={44} h={44} radius="md" alt="" />
                      <Stack gap={0}>
                        <Text fz="sm" fw={600}>{p.name}</Text>
                        <Text fz="xs" c="dimmed">SL-{String(p.id).padStart(4, '0')}</Text>
                      </Stack>
                    </Group>
                  </Table.Td>
                  <Table.Td>
                    <Group gap={4}>
                      {p.categoryIds.map((cid) => <Badge key={cid} variant="light" size="sm">{getCategory(cid).name}</Badge>)}
                    </Group>
                  </Table.Td>
                  <Table.Td fw={600}>{formatPrice(p.price)}</Table.Td>
                  <Table.Td>{p.stock}</Table.Td>
                  <Table.Td><StockBadge stock={p.stock} /></Table.Td>
                  <Table.Td>
                    <Group gap={4} justify="flex-end" wrap="nowrap">
                      <Tooltip label="View in store">
                        <ActionIcon component={Link} to={`/products/${p.id}`} variant="subtle" color="gray" aria-label="View"><IconExternalLink size={18} /></ActionIcon>
                      </Tooltip>
                      <Tooltip label="Edit">
                        <ActionIcon component={Link} to={`/admin/products/${p.id}/edit`} variant="subtle" aria-label="Edit"><IconEdit size={18} /></ActionIcon>
                      </Tooltip>
                    </Group>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>

        {visible.length === 0 && <Text ta="center" c="dimmed" py="xl">No products match your filters.</Text>}
      </Paper>
    </>
  );
}
