import { Alert, Button, Group, Text } from '@mantine/core';
import { IconAlertCircle, IconRefresh } from '@tabler/icons-react';

export default function ErrorState({ error, onRetry, title = 'Could not load data' }) {
  return (
    <Alert color="red" variant="light" icon={<IconAlertCircle size={18} />} title={title} radius="lg">
      <Group justify="space-between" gap="sm">
        <Text fz="sm">{error?.message ?? 'Something went wrong.'}</Text>
        {onRetry && (
          <Button size="xs" variant="white" color="red" leftSection={<IconRefresh size={14} />} onClick={onRetry}>
            Try again
          </Button>
        )}
      </Group>
    </Alert>
  );
}
