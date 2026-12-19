import { useState } from 'react';
import { router } from 'expo-router';
import { ThemeProvider, useTheme } from '@/theme';
import { Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { Confirmation } from '@/components/Job';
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
  const [state, setState] = useState<'form' | 'sending' | 'sent'>('form');
  // Supabase: supabase.auth.resetPasswordForEmail(email)
  const send = () => { setState('sending'); setTimeout(() => setState('sent'), 1200); };
  const foot = <Note center>No email, or the link doesn’t arrive? Your depot manager can reset your password in the dashboard.</Note>;
  if (state === 'sent') {
    return (
      <Screen sos={false} tabs={false} footer={foot}>
        <Confirmation title="Check your email" text="If that email has an NRL account, a reset link is on its way. It works for 30 minutes.">
          <Button onPress={() => router.back()}>Back to sign in</Button>
        </Confirmation>
      </Screen>
    );
  }
  return (
    <Screen title="Reset password" sos={false} tabs={false} footer={foot}>
      <Text variant="bodyLg" color={c.inkMuted} style={{ marginHorizontal: 4 }}>Enter the email for your NRL dashboard account. We’ll send a link to set a new password.</Text>
      <TextField label="Email" value={email} onChangeText={setEmail} placeholder="you@nrlogistics.com.au" keyboardType="email-address" autoComplete="email" />
      <Button icon="mail" loading={state === 'sending'} onPress={send}>{state === 'sending' ? 'Sending…' : 'Send reset link'}</Button>
    </Screen>
  );
}
