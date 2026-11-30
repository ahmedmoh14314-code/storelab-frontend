import { useState } from 'react';
import { Alert, Anchor, Button, Divider, Group, PasswordInput, Stack, Text, TextInput, Title } from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconAlertCircle } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';
import { toFormErrors } from '../../services/api';

export default function Login() {
  const { login } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);

  const form = useForm({
    initialValues: { email: '', password: '' },
    validate: {
      email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? null : 'Enter a valid email'),
      password: (v) => (v ? null : 'Password is required'),
    },
  });

  const handleSubmit = async ({ email, password }) => {
    setSubmitting(true);
    setServerError(null);
    try {
      // GuestOnly redirects once the user is set (back to `from`, or by role).
      await login(email.trim(), password);
    } catch (error) {
      form.setErrors(toFormErrors(error));
      setServerError(error.status === 401 ? 'Incorrect email or password.' : error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)} noValidate>
      <Stack gap="lg">
        <Stack gap={4}>
          <Title order={1} fz={26} fw={700}>Sign in</Title>
          <Text c="dimmed" fz="sm">Continue to your StoreLab account</Text>
        </Stack>

        {serverError && (
          <Alert color="red" variant="light" radius="md" icon={<IconAlertCircle size={18} />}>{serverError}</Alert>
        )}

        <TextInput
          size="md"
          label="Email"
          type="email"
          autoComplete="email"
          {...form.getInputProps('email')}
        />

        <Stack gap={6}>
          <Group justify="space-between" align="baseline">
            <Text component="label" htmlFor="login-password" fz="md" fw={500}>Password</Text>
            <Anchor component={Link} to="/forgot-password" fz="sm">Forgot password?</Anchor>
          </Group>
          <PasswordInput
            id="login-password"
            size="md"
            autoComplete="current-password"
            {...form.getInputProps('password')}
          />
        </Stack>

        <Button type="submit" fullWidth size="md" color="dark" loading={submitting}>
          Sign in
        </Button>

        <Divider />

        <Text ta="center" fz="sm" c="dimmed">
          New to StoreLab?{' '}
          <Anchor component={Link} to="/register" fz="sm" fw={600}>Create an account</Anchor>
        </Text>
      </Stack>
    </form>
  );
}
