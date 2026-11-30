import { useState } from 'react';
import { Alert, Anchor, Button, Group, Stack, Text, TextInput, ThemeIcon, Title } from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconAlertCircle, IconArrowLeft, IconMail, IconMailCheck } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

import { forgotPassword } from '../../services/auth';
import { toFormErrors } from '../../services/api';

export default function ForgotPassword() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);

  const form = useForm({
    initialValues: { email: '' },
    validate: { email: (v) => (/^\S+@\S+\.\S+$/.test(v) ? null : 'Enter a valid email') },
  });

  const handleSubmit = async ({ email }) => {
    setSubmitting(true);
    setServerError(null);
    try {
      await forgotPassword(email.trim());
      setSent(true);
    } catch (error) {
      form.setErrors(toFormErrors(error));
      setServerError(error.status === 429 ? 'Too many attempts. Please wait a minute and try again.' : error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const backLink = (
    <Anchor component={Link} to="/login" fz="sm" ta="center">
      <Group gap={4} justify="center"><IconArrowLeft size={14} /> Back to sign in</Group>
    </Anchor>
  );

  if (sent) {
    return (
      <Stack align="center" ta="center" gap="md">
        <ThemeIcon size={64} radius="xl" variant="light" color="teal"><IconMailCheck size={32} /></ThemeIcon>
        <Title order={2}>Check your email</Title>
        <Text c="dimmed" fz="sm">
          If an account exists for <b>{form.values.email}</b>, you'll receive a link to reset your password.
        </Text>
        {backLink}
      </Stack>
    );
  }

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack gap="md">
        <Stack gap={4}>
          <Title order={2}>Forgot password?</Title>
          <Text c="dimmed" fz="sm">Enter your email and we'll send you a reset link.</Text>
        </Stack>
        {serverError && <Alert color="red" variant="light" icon={<IconAlertCircle size={16} />}>{serverError}</Alert>}
        <TextInput label="Email" placeholder="you@example.com" leftSection={<IconMail size={16} />} {...form.getInputProps('email')} />
        <Button type="submit" fullWidth size="md" loading={submitting}>Send reset link</Button>
        {backLink}
      </Stack>
    </form>
  );
}
