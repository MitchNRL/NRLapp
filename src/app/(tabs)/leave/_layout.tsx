import { Stack } from 'expo-router';
import { useTheme } from '@/theme';

export default function LeaveLayout() {
  const { c } = useTheme();
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.bg } }}>
      <Stack.Screen name="type" options={{ presentation: 'formSheet', sheetAllowedDetents: [0.62], sheetGrabberVisible: true, sheetCornerRadius: 28 }} />
    </Stack>
  );
}
