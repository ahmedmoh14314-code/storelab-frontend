import { Anchor, Button, Checkbox, Group, PasswordInput, Stack, Text, TextInput, Title } from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconLock, IconMail } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

export default function Login() {
  const form = useForm({
    initialValues: { email: '', password: '', remember: false },
    validate: {
      email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? null : 'Enter a valid email'),
      password: (v) => (v ? null : 'Password is required'),
    },
  });

  // UI only: connect to the login endpoint later.
  const handleSubmit = () => {};

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap="md">
        <Stack gap={4}>
          <Title order={2}>Welcome back</Title>
          <Text c="dimmed" fz="sm">Sign in to your account to continue.</Text>
        </Stack>
        <TextInput label="Email" placeholder="you@example.com" leftSection={<IconMail size={16} />} {...form.getInputProps('email')} />
        <PasswordInput label="Password" placeholder="Your password" leftSection={<IconLock size={16} />} {...form.getInputProps('password')} />
        <Group justify="space-between">
          <Checkbox label="Remember me" {...form.getInputProps('remember', { type: 'checkbox' })} />
          <Anchor component={Link} to="/forgot-password" fz="sm">Forgot password?</Anchor>
        </Group>
        <Button type="submit" fullWidth size="md">Sign in</Button>
        <Text ta="center" fz="sm" c="dimmed">
          Don't have an account? <Anchor component={Link} to="/register" fw={600}>Create one</Anchor>
        </Text>
      </Stack>
    </form>
  );
}
