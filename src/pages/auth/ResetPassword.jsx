import { useState } from 'react';
import { Alert, Button, PasswordInput, Stack, Text, TextInput, ThemeIcon, Title } from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconAlertCircle, IconCircleCheck, IconLock, IconMail } from '@tabler/icons-react';
import { Link, useSearchParams } from 'react-router-dom';

import { resetPassword } from '../../services/auth';
import { toFormErrors } from '../../services/api';

// The API emails links like /reset-password?token=...&email=...
export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get('token');
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);

  const form = useForm({
    initialValues: { email: params.get('email') ?? '', password: '', password_confirmation: '' },
    validate: {
      email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? null : 'Enter a valid email'),
      password: (v) => (v.length >= 8 ? null : 'Password must be at least 8 characters'),
      password_confirmation: (v, values) => (v === values.password ? null : 'Passwords do not match'),
    },
  });

  const handleSubmit = async (values) => {
    setSubmitting(true);
    setServerError(null);
    try {
      await resetPassword({ ...values, email: values.email.trim(), token });
      setDone(true);
    } catch (error) {
      form.setErrors(toFormErrors(error));
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <Stack align="center" ta="center" gap="md">
        <ThemeIcon size={64} radius="xl" variant="light" color="teal"><IconCircleCheck size={32} /></ThemeIcon>
        <Title order={2}>Password updated</Title>
        <Text c="dimmed" fz="sm">You can now sign in with your new password.</Text>
        <Button component={Link} to="/login" fullWidth>Go to sign in</Button>
      </Stack>
    );
  }

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap="md">
        <Stack gap={4}>
          <Title order={2}>Set a new password</Title>
          <Text c="dimmed" fz="sm">Choose a strong password you haven't used before.</Text>
        </Stack>
        {!token && (
          <Alert color="orange" variant="light" icon={<IconAlertCircle size={16} />}>
            This page needs the link from your reset email. <Link to="/forgot-password">Request a new link</Link>.
          </Alert>
        )}
        {serverError && <Alert color="red" variant="light" icon={<IconAlertCircle size={16} />}>{serverError}</Alert>}
        <TextInput label="Email" placeholder="you@example.com" leftSection={<IconMail size={16} />} {...form.getInputProps('email')} />
        <PasswordInput label="New password" placeholder="At least 8 characters" leftSection={<IconLock size={16} />} {...form.getInputProps('password')} />
        <PasswordInput label="Confirm new password" placeholder="Repeat your password" leftSection={<IconLock size={16} />} {...form.getInputProps('password_confirmation')} />
        <Button type="submit" fullWidth size="md" loading={submitting} disabled={!token}>Reset password</Button>
      </Stack>
    </form>
  );
}
