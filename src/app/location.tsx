import { View } from 'react-native';
import { router } from 'expo-router';
import { space, radius, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { BackHeader, Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { Icon, type IconName } from '@/components/Icon';
import { Card, Note, Overline, Text } from '@/components/ui';

const WHY: [IconName, string][] = [
  ['shield', 'If you send an SOS, help gets your exact position'],
  ['truck', 'Dispatch can see where the truck is without ringing you'],
  ['clock', 'Clock on and arrival times are saved with where you were'],
];

/**
 * Explains location before the phone asks, at the first clock-on.
 * Google Play needs this disclosure to approve background location.
 */
export default function LocationExplainer() {
  const { c } = useTheme();
  const explained = useApp((s) => s.explainLocation);
  const clockOn = useApp((s) => s.clockOn);

  const proceed = () => {
    // Build step 2: Location.requestForegroundPermissionsAsync(), then requestBackgroundPermissionsAsync(),
    // then startLocationUpdatesAsync() with a foreground service notification on Android.
    explained();
    clockOn();
    router.replace('/');
  };

  return (
    <Screen header={<BackHeader subtitle="Before you clock on" title="Location" sos={false} />}
      footer={<><Button size="hero" onPress={proceed}>Continue</Button><Note center>You can change this in your phone’s Settings at any time.</Note></>}>
      <Text variant="displayMd" style={{ fontSize: 30, lineHeight: 34 }}>Share your location while you’re on shift</Text>
      <Text variant="bodyLg" color={c.inkMuted}>Only from clock on to clock off. Never on days off, and never once you’ve clocked off.</Text>
      <Card style={{ gap: 14 }}>
        {WHY.map(([icon, text]) => (
          <View key={text} style={{ flexDirection: 'row', gap: space[3], alignItems: 'center' }}>
            <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: c.accentSoft, alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={20} color={c.accent} /></View>
            <Text variant="body" style={{ flex: 1 }}>{text}</Text>
          </View>
        ))}
      </Card>
      <View style={{ borderRadius: radius.md, backgroundColor: c.surface2, padding: space[4], gap: 6 }}>
        <Overline>Next, your phone will ask</Overline>
        <Text variant="body">Choose <Text variant="label">Allow all the time</Text>. On iPhone, choose <Text variant="label">Change to Always Allow</Text>. Otherwise sharing stops when the screen locks.</Text>
      </View>
    </Screen>
  );
}
