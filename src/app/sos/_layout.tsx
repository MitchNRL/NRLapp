import { Stack } from 'expo-router';
import { ThemeProvider } from '@/theme';

/** SOS is always dark, whatever the Display setting: it's an emergency surface. */
export default function SosLayout() {
  return (
    <ThemeProvider force="dark">
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#070809' }, gestureEnabled: false }} />
    </ThemeProvider>
  );
}
