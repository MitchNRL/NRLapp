import { ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { onPhoto, space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { PhotoHeader, PhotoOverline } from '@/components/Chrome';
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
  const insets = useSafeAreaInsets();
  const finish = useApp((s) => s.finishWelcome);
  const done = () => { finish(); router.replace('/'); };
  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.bg }} contentContainerStyle={{ paddingBottom: insets.bottom + space[6] }}>
      <PhotoHeader photo="sunrise" height={280} imageTop={-110}>
        <PhotoOverline>Signed in</PhotoOverline>
        <Text variant="heading" color={onPhoto.ink} style={{ marginTop: 4 }}>Welcome, {driver.firstName}</Text>
      </PhotoHeader>
      <View style={{ paddingHorizontal: space[5], gap: 4, paddingTop: space[2] }}>
        {POINTS.map(([title, detail]) => (
          <View key={title} style={{ flexDirection: 'row', gap: 14, paddingVertical: 10 }}>
            <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: c.successSoft, alignItems: 'center', justifyContent: 'center' }}>
              <Icon name="check" size={15} strokeWidth={3} color={c.success} />
            </View>
            <View style={{ flex: 1 }}>
              <Text variant="label" style={{ fontSize: 17 }}>{title}</Text>
              <Text variant="caption" color={c.inkMuted}>{detail}</Text>
            </View>
          </View>
        ))}
        <Card style={{ gap: space[3], marginTop: space[3] }}>
          <Text variant="body"><Text variant="label">Turn on notifications</Text> to hear about roster changes and leave decisions, even when the app is closed.</Text>
          {/* expo-notifications: requestPermissionsAsync(), then save the Expo push token to push_tokens. */}
          <Button icon="bell" onPress={done}>Turn on notifications</Button>
          <Button variant="ghost" size="md" onPress={done}>Not now</Button>
        </Card>
      </View>
    </ScrollView>
  );
}
