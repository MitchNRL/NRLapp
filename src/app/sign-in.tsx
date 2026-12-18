import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, View } from 'react-native';
import { Link, router } from 'expo-router';
import { ThemeProvider, space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { Note, Text, TextField } from '@/components/ui';

/** Sign in always stays dark: the all-white logo is only used here, on the dark screen. */
export default function SignInScreen() {
  return (
    <ThemeProvider force="dark">
      <SignIn />
    </ThemeProvider>
  );
}

function SignIn() {
  const { c } = useTheme();
  const signIn = useApp((s) => s.signIn);
  const seenWelcome = useApp((s) => s.seenWelcome);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  // Sample build: any email and password signs in. Supabase Auth replaces this.
  const submit = () => {
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      signIn();
      router.replace(seenWelcome ? '/' : '/welcome');
    }, 700);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: c.bg }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Screen footer={<Note center>After this, you can unlock with Face ID or your fingerprint.{'\n'}Trouble signing in? Ask your depot manager.</Note>}>
        <Image source={require('../../assets/images/nrl-logo-white.png')} accessibilityLabel="National Refrigerated Logistics"
          style={{ width: 300, height: 44, marginTop: space[10] }} resizeMode="contain" />
        <View style={{ marginTop: space[12], gap: 4 }}>
          <Text variant="displayMd" accessibilityRole="header">Sign in</Text>
          <Text variant="bodyLg" color={c.inkMuted}>Use your NRL dashboard account.</Text>
        </View>
        <TextField label="Email" value={email} onChangeText={setEmail} placeholder="you@nrlogistics.com.au" keyboardType="email-address" autoComplete="email" />
        <TextField label="Password" value={password} onChangeText={setPassword} secureTextEntry autoComplete="password" />
        <Button size="hero" loading={busy} onPress={submit}>Sign in</Button>
        <Link href="/forgot-password" style={{ alignSelf: 'center', padding: space[3] }}>
          <Text variant="label" color={c.accent} style={{ textDecorationLine: 'underline' }}>Forgot password?</Text>
        </Link>
      </Screen>
    </KeyboardAvoidingView>
  );
}
