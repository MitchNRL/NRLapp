import { View } from 'react-native';
import { router } from 'expo-router';
import { space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { Icon } from '@/components/Icon';
import { Card, Text } from '@/components/ui';
import { driver } from '@/data/sample';

const POINTS = [
  ['Your roster, always up to date', 'Changes come straight from the depot'],
  ['Your shift, stop by stop', 'Clock on, mark each stop, record returns'],
  ['SOS on every screen', 'Reaches 24/7 dispatch and the fleet manager'],
  ['Leave in a few taps', 'Your manager approves it in the dashboard'],
] as const;

/** Shown once, after the first sign in. */
export default function Welcome() {
  const { c } = useTheme();
  const finish = useApp((s) => s.finishWelcome);
  const done = () => { finish(); router.replace('/'); };
  return (
    <Screen footer={
      <>
        <Card style={{ gap: space[3] }}>
          <Text variant="body"><Text variant="label">Turn on notifications</Text> so you hear about roster changes and leave decisions, even when the app is closed.</Text>
          {/* expo-notifications: requestPermissionsAsync(), then save the Expo push token to push_tokens. */}
          <Button icon="bell" onPress={done}>Turn on notifications</Button>
        </Card>
        <Button variant="ghost" onPress={done}>Not now</Button>
      </>
    }>
      <Text variant="caption" color={c.inkMuted} style={{ marginTop: space[6] }}>Welcome, {driver.firstName}</Text>
      <Text variant="displayLg" accessibilityRole="header">You’re all set up</Text>
      <View style={{ gap: space[4], marginTop: space[2] }}>
        {POINTS.map(([title, detail]) => (
          <View key={title} style={{ flexDirection: 'row', gap: space[3] }}>
            <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: c.successSoft, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="check" size={16} strokeWidth={2.5} color={c.success} />
            </View>
            <View style={{ flex: 1 }}>
              <Text variant="label" style={{ fontSize: 16 }}>{title}</Text>
              <Text variant="caption" color={c.inkMuted} style={{ fontSize: 14 }}>{detail}</Text>
            </View>
          </View>
        ))}
      </View>
    </Screen>
  );
}
