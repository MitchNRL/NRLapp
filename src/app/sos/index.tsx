import { Linking, View } from 'react-native';
import { router } from 'expo-router';
import { space, useTheme } from '@/theme';
import { BackHeader, Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { Icon } from '@/components/Icon';
import { SosHold } from '@/components/Job';
import { Text } from '@/components/ui';
import { todayShift } from '@/data/sample';

/** Step 1: hold for 2 seconds. Nothing is sent until the driver chooses what happened. */
export default function SosStart() {
  const { c } = useTheme();
  return (
    <Screen scroll={false}
      header={<BackHeader close danger sos={false} subtitle={`${todayShift.run} · ${todayShift.truck}`} title="Emergency" onBack={() => router.dismiss()} />}
      footer={
        <>
          <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6 }}>
            <Icon name="mapPin" size={16} color={c.inkMuted} />
            <Text variant="body" color={c.inkMuted}>Your location is shared · ±8 m</Text>
          </View>
          <Button variant="danger" size="hero" icon="phone" onPress={() => Linking.openURL('tel:000')}>Call 000: someone is hurt</Button>
        </>
      }>
      <Text variant="bodyLg" color={c.inkMuted} style={{ textAlign: 'center', marginTop: space[4] }}>
        Press and hold for 2 seconds.{'\n'}Nothing is sent until you choose what happened.
      </Text>
      <View style={{ flex: 1, justifyContent: 'center' }}>
        <SosHold onTrigger={() => router.push('/sos/category')} />
      </View>
    </Screen>
  );
}
