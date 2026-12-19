import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemeProvider, fonts, space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { PhotoHeader } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { Note, Text, TextField } from '@/components/ui';

/** Sign in always stays dark. The colour logo sits over the blue-hour truck photo; it appears nowhere else in the app. */
export default function SignInScreen() {
  return (
    <ThemeProvider force="dark">
      <SignIn />
    </ThemeProvider>
  );
}

function SignIn() {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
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
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingBottom: insets.bottom + space[6] }} keyboardShouldPersistTaps="handled">
        <PhotoHeader photo="bluehour" height={300} imageTop={-30}>
          <Image source={require('../../assets/images/nrl-logo-colour.png')} accessibilityLabel="National Refrigerated Logistics"
            style={{ width: 250, height: 37 }} resizeMode="contain" />
          <Text variant="overline" color="rgba(255,255,255,0.7)" style={{ marginTop: 10, letterSpacing: 1.8, fontFamily: fonts.bold }}>Driver app</Text>
        </PhotoHeader>
        <View style={{ paddingHorizontal: space[5], paddingTop: space[2], gap: space[3] }}>
          <Text variant="heading" accessibilityRole="header">Sign in</Text>
          <Text variant="bodyLg" color={c.inkMuted} style={{ marginTop: -6 }}>Use your NRL dashboard account.</Text>
          <TextField label="Email" value={email} onChangeText={setEmail} placeholder="you@nrlogistics.com.au" keyboardType="email-address" autoComplete="email" />
          <TextField label="Password" value={password} onChangeText={setPassword} secureTextEntry autoComplete="password" />
          <Button loading={busy} onPress={submit} style={{ marginTop: space[2] }}>Sign in</Button>
          <Pressable onPress={() => router.push('/forgot-password')} accessibilityRole="link" style={{ alignSelf: 'center', padding: space[3] }}>
            <Text variant="label" color={c.accent}>Forgot password?</Text>
          </Pressable>
        </View>
        <View style={{ flex: 1, justifyContent: 'flex-end', paddingHorizontal: space[5] }}>
          <Note center>After this, you can unlock with Face ID or your fingerprint.{'\n'}Trouble signing in? Ask your depot manager.</Note>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
