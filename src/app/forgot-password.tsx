import { useState } from 'react';
import { ThemeProvider, useTheme } from '@/theme';
import { BackHeader, Screen } from '@/components/Chrome';
import { AsyncButton } from '@/components/Buttons';
import { Note, Text, TextField } from '@/components/ui';

export default function ForgotPasswordScreen() {
  return (
    <ThemeProvider force="dark">
      <ForgotPassword />
    </ThemeProvider>
  );
}

function ForgotPassword() {
  const { c } = useTheme();
  const [email, setEmail] = useState('');
  return (
    <Screen header={<BackHeader subtitle="Sign in" title="Reset password" sos={false} />}
      footer={<Note>No email, or the link doesn’t arrive? Your depot manager can reset your password in the dashboard.</Note>}>
      <Text variant="bodyLg" color={c.ink}>Enter the email for your NRL dashboard account. We’ll send you a link to set a new password.</Text>
      <TextField label="Email" value={email} onChangeText={setEmail} placeholder="you@nrlogistics.com.au" keyboardType="email-address" autoComplete="email" />
      {/* Supabase: supabase.auth.resetPasswordForEmail(email) */}
      <AsyncButton icon="arrowRight" loadingLabel="Sending link…" successLabel="Link sent. Check your email" onPress={() => new Promise((r) => setTimeout(r, 1200))}>
        Send reset link
      </AsyncButton>
    </Screen>
  );
}
