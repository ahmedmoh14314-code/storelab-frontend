import { useState } from 'react';
import { Alert, Anchor, Button, Checkbox, PasswordInput, Stack, Text, TextInput, Title } from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconAlertCircle } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

import { useAuth } from '../../context/AuthContext';
import { toFormErrors } from '../../services/api';

export default function Register() {
  const { register } = useAuth();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);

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

  const handleSubmit = async ({ name, email, password, password_confirmation }) => {
    setSubmitting(true);
    setServerError(null);
    try {
      // GuestOnly redirects to the store once the user is set.
      await register({ name: name.trim(), email: email.trim(), password, password_confirmation });
    } catch (error) {
      const fieldErrors = toFormErrors(error);
      form.setErrors(fieldErrors);
      if (Object.keys(fieldErrors).length === 0) setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)} noValidate>
      <Stack gap="lg">
        <Stack gap={4}>
          <Title order={1} fz={26} fw={700}>Create your account</Title>
          <Text c="dimmed" fz="sm">Shop faster and keep track of your orders</Text>
        </Stack>
        {serverError && <Alert color="red" variant="light" icon={<IconAlertCircle size={16} />}>{serverError}</Alert>}
        <TextInput size="md" label="Full name" autoComplete="name" {...form.getInputProps('name')} />
        <TextInput size="md" label="Email" type="email" autoComplete="email" {...form.getInputProps('email')} />
        <PasswordInput size="md" label="Password" description="At least 8 characters" autoComplete="new-password" {...form.getInputProps('password')} />
        <PasswordInput size="md" label="Confirm password" autoComplete="new-password" {...form.getInputProps('password_confirmation')} />
        <Checkbox label="I agree to the terms and privacy policy" {...form.getInputProps('terms', { type: 'checkbox' })} />
        <Button type="submit" fullWidth size="md" color="dark" loading={submitting}>Create account</Button>
        <Text ta="center" fz="sm" c="dimmed">
          Already have an account? <Anchor component={Link} to="/login" fz="sm" fw={600}>Sign in</Anchor>
        </Text>
      </Stack>
    </form>
  );
}
