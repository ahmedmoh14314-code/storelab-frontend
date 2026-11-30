import { Button, Paper, Stack, Text, ThemeIcon, Title } from '@mantine/core';
import { Link } from 'react-router-dom';

export default function EmptyBlock({ icon: Icon, title, description, actionLabel, actionTo }) {
  return (
    <Paper withBorder p={{ base: 'xl', sm: 48 }}>
      <Stack align="center" gap="sm" ta="center">
        {Icon && (
          <ThemeIcon size={64} radius="xl" variant="light">
            <Icon size={32} stroke={1.5} />
          </ThemeIcon>
        )}
        <Title order={3}>{title}</Title>
        {description && <Text c="dimmed" maw={420}>{description}</Text>}
        {actionLabel && (
          <Button component={Link} to={actionTo} mt="sm">{actionLabel}</Button>
        )}
      </Stack>
    </Paper>
  );
}
