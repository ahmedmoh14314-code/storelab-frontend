import { Button, Container, Group, Stack, Text, Title } from '@mantine/core';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <Container size="sm" py={96}>
      <Stack align="center" ta="center" gap="md">
        <Text fz={96} fw={800} ff="heading" c="navy.1" lh={1}>404</Text>
        <Title order={2}>Page not found</Title>
        <Text c="dimmed" maw={400}>The page you're looking for doesn't exist or has been moved.</Text>
        <Group mt="sm">
          <Button component={Link} to="/">Go home</Button>
          <Button component={Link} to="/products" variant="default">Browse products</Button>
        </Group>
      </Stack>
    </Container>
  );
}
