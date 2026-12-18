import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { Saira_600SemiBold } from '@expo-google-fonts/saira';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { ThemeProvider, useTheme } from '@/theme';
import { useApp } from '@/store/app';

export default function RootLayout() {
  const [loaded] = useFonts({ Saira_600SemiBold, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold });
  if (!loaded) return null;
  return (
    <ThemeProvider>
      <Routes />
    </ThemeProvider>
  );
}

function Routes() {
  const { c, name } = useTheme();
  const signedIn = useApp((s) => s.signedIn);
  return (
    <>
      <StatusBar style={name === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg }, animation: 'slide_from_right' }}>
        <Stack.Protected guard={!signedIn}>
          <Stack.Screen name="sign-in" />
          <Stack.Screen name="forgot-password" />
        </Stack.Protected>
        <Stack.Protected guard={signedIn}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="welcome" options={{ animation: 'fade' }} />
          <Stack.Screen name="location" />
          <Stack.Screen name="notifications" />
          {/* SOS slides up over everything and can't be swiped away by accident. */}
          <Stack.Screen name="sos" options={{ presentation: 'fullScreenModal', animation: 'slide_from_bottom', gestureEnabled: false }} />
        </Stack.Protected>
      </Stack>
    </>
  );
}
