import { Linking, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { radius, space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { BackHeader, Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { Note, SystemBanner, Text } from '@/components/ui';
import { contacts, driver, sosLabel, todayShift, type SosCategory } from '@/data/sample';

/** The SOS couldn't reach the server: send the same alert as a text message instead. */
export default function SosNoSignal() {
  const { c } = useTheme();
  const { id } = useLocalSearchParams<{ id: SosCategory }>();
  const sentAt = useApp((s) => s.sos.sentAt);
  const label = id ? sosLabel[id] : 'Emergency';
  const body = `NRL SOS: ${label}\n${driver.firstName}, ${todayShift.truck}, ${todayShift.run}\nM7 westbound, ±8 m\nMap: maps.google.com/?q=…\nTime ${sentAt ?? ''}`;
  const to = [contacts[0]?.phone, contacts[1]?.phone].join(',');

  // Build step 3: expo-sms SMS.sendSMSAsync([dispatch, fleetManager], body) opens the phone's own Messages app.
  const sendText = () => Linking.openURL(`sms:${to}?body=${encodeURIComponent(body)}`).finally(() => router.replace('/sos/sent'));

  return (
    <Screen header={<BackHeader close danger sos={false} subtitle={label} title="No signal here" onBack={() => router.dismiss()} />}
      footer={
        <>
          <Button variant="danger" size="hero" icon="message" onPress={sendText}>Send as text message</Button>
          <Button variant="secondary" icon="phone" onPress={() => Linking.openURL(`tel:${contacts[0]?.phone ?? ''}`)}>Call 24/7 dispatch</Button>
          <Note center>The app keeps trying too, and tells you when the alert goes through.</Note>
        </>
      }>
      <SystemBanner kind="offline" title="Your alert hasn’t sent yet" detail="No mobile data at this spot" />
      <Text variant="bodyLg">Send it as a text message instead. A text can get through where data can’t.</Text>
      <View style={{ borderRadius: radius.lg, borderWidth: 1, borderColor: c.line, backgroundColor: c.surface1, overflow: 'hidden' }}>
        <View style={{ flexDirection: 'row', gap: space[2], padding: space[3], paddingHorizontal: space[4], borderBottomWidth: 1, borderBottomColor: c.line }}>
          <Text variant="body" color={c.inkMuted}>To</Text>
          <Text variant="label">24/7 dispatch, Fleet manager</Text>
        </View>
        <Text variant="body" style={{ padding: space[4], lineHeight: 23, fontVariant: ['tabular-nums'] }}>{body}</Text>
      </View>
    </Screen>
  );
}
