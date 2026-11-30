import { Anchor, Button, Checkbox, PasswordInput, Stack, Text, TextInput, Title } from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconLock, IconMail, IconUser } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

export default function Register() {
  const form = useForm({
    initialValues: { name: '', email: '', password: '', password_confirmation: '', terms: false },
    validate: {
      name: (v) => (v.trim().length >= 2 ? null : 'Name must be at least 2 characters'),
      email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? null : 'Enter a valid email'),
      password: (v) => (v.length >= 8 ? null : 'Password must be at least 8 characters'),
      password_confirmation: (v, values) => (v === values.password ? null : 'Passwords do not match'),
      terms: (v) => (v ? null : 'You must accept the terms'),
    },
  });

  // UI only: connect to the register endpoint later.
  const handleSubmit = () => {};

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap="md">
        <Stack gap={4}>
          <Title order={2}>Create an account</Title>
          <Text c="dimmed" fz="sm">Join StoreLab and start shopping in minutes.</Text>
        </Stack>
        <TextInput label="Full name" placeholder="John Doe" leftSection={<IconUser size={16} />} {...form.getInputProps('name')} />
        <TextInput label="Email" placeholder="you@example.com" leftSection={<IconMail size={16} />} {...form.getInputProps('email')} />
        <PasswordInput label="Password" placeholder="At least 8 characters" leftSection={<IconLock size={16} />} {...form.getInputProps('password')} />
        <PasswordInput label="Confirm password" placeholder="Repeat your password" leftSection={<IconLock size={16} />} {...form.getInputProps('password_confirmation')} />
        <Checkbox label="I agree to the terms and privacy policy" {...form.getInputProps('terms', { type: 'checkbox' })} />
        <Button type="submit" fullWidth size="md">Create account</Button>
        <Text ta="center" fz="sm" c="dimmed">
          Already have an account? <Anchor component={Link} to="/login" fw={600}>Sign in</Anchor>
        </Text>
      </Stack>
    </form>
  );
}
