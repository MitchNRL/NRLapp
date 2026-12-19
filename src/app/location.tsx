import { View } from 'react-native';
import { router } from 'expo-router';
import { space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { Icon, type IconName } from '@/components/Icon';
import { Card, Note, Text } from '@/components/ui';

const WHY: [IconName, string][] = [
  ['shield', 'If you send an SOS, help gets your exact spot'],
  ['truck', 'Dispatch can see where the truck is without ringing you'],
  ['clock', 'Arrival times are saved with where you were'],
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
    <Screen sos={false} tabs={false} subtitle="Before you clock on"
      footer={<><Button onPress={proceed}>Continue</Button><Note center>You can change this in your phone’s Settings at any time.</Note></>}>
      <View style={{ width: 64, height: 64, borderRadius: 22, backgroundColor: c.accentSoft, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="mapPin" size={30} strokeWidth={2} color={c.accent} />
      </View>
      <Text variant="heading">Share your location while you’re on shift</Text>
      <Text variant="bodyLg" color={c.inkMuted}>Only from clock on to clock off. Never on days off.</Text>
      <Card style={{ paddingVertical: space[2] }}>
        {WHY.map(([icon, text]) => (
          <View key={text} style={{ flexDirection: 'row', gap: 14, alignItems: 'center', paddingVertical: 10 }}>
            <View style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: c.lens, alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={18} strokeWidth={2} color={c.accent} /></View>
            <Text variant="body" style={{ flex: 1, fontSize: 16 }}>{text}</Text>
          </View>
        ))}
      </Card>
      <View style={{ borderRadius: 20, backgroundColor: c.accentSoft, padding: space[4], gap: 4 }}>
        <Text variant="overline" color={c.accent}>Next, your phone asks</Text>
        <Text variant="body">Choose <Text variant="label">Allow all the time</Text>. On iPhone, choose <Text variant="label">Change to Always Allow</Text>. Otherwise sharing stops when the screen locks.</Text>
      </View>
    </Screen>
  );
}
