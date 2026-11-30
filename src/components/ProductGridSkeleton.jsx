import { Card, SimpleGrid, Skeleton } from '@mantine/core';

export default function ProductGridSkeleton({ count = 6, cols = { base: 1, xs: 2, lg: 3 } }) {
  return (
    <SimpleGrid cols={cols} spacing="lg">
      {Array.from({ length: count }, (_, i) => (
        <Card key={i} padding="md">
          <Card.Section><Skeleton h={240} radius={0} /></Card.Section>
          <Skeleton h={10} w="40%" mt="md" />
          <Skeleton h={14} w="80%" mt="sm" />
          <Skeleton h={18} w="30%" mt="md" />
        </Card>
      ))}
    </SimpleGrid>
  );
}
