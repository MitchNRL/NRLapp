import { Linking, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { fonts, space } from '@/theme';
import { useApp } from '@/store/app';
import { SosFrame } from '@/components/Sos';
import { Button } from '@/components/Buttons';
import { SosButton } from '@/components/Sos';
import { Icon } from '@/components/Icon';
import { Text } from '@/components/ui';
import { contacts, driver, sosLabel, todayShift, type SosCategory } from '@/data/sample';

/** The SOS couldn't reach the server: send the same alert as a text message instead. */
export default function SosNoSignal() {
  const { id } = useLocalSearchParams<{ id: SosCategory }>();
  const sentAt = useApp((s) => s.sos.sentAt);
  const label = id ? sosLabel[id] : 'Emergency';
  const body = `NRL SOS: ${label}\n${driver.firstName}, ${todayShift.run}\nM7 westbound, ±8 m\nmaps.google.com/?q=-33.79,150.87\nTime ${sentAt ?? ''}`;
  const to = [contacts[0]?.phone, contacts[1]?.phone].join(',');
  // Build step 3: expo-sms SMS.sendSMSAsync([dispatch, fleetManager], body) opens the phone's own Messages app.
  const sendText = () => Linking.openURL(`sms:${to}?body=${encodeURIComponent(body)}`).finally(() => router.replace('/sos/sent'));
  return (
    <SosFrame label="Not sent yet" labelColor="#F5B748"
      pill={
        <View style={{ height: 30, paddingHorizontal: 12, borderRadius: 15, backgroundColor: 'rgba(245,183,72,0.14)', flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Icon name="signal" size={14} strokeWidth={2.2} color="#F5B748" /><Text variant="caption" color="#F5B748" style={{ fontSize: 12, fontFamily: fonts.semibold }}>No data signal</Text>
        </View>
      }
      bottom={
        <>
          <Button onPhoto icon="message" onPress={sendText}>Send as text message</Button>
          <View style={{ flexDirection: 'row' }}><SosButton icon="phone" label="Call 24/7 dispatch" onPress={() => Linking.openURL(`tel:${contacts[0]?.phone ?? ''}`)} /></View>
          <Text variant="caption" color="rgba(255,255,255,0.55)" style={{ textAlign: 'center' }}>The app keeps trying too, and tells you when it gets through.</Text>
        </>
      }>
      <Text variant="heading" color="#FFFFFF" style={{ marginTop: space[6] }}>Send it as a text</Text>
      <Text variant="bodyLg" color="rgba(255,255,255,0.72)" style={{ marginTop: 6 }}>A text can get through where data can’t. It’s already written for you.</Text>
      <View style={{ marginTop: space[5], padding: 16, borderRadius: 24, backgroundColor: '#15171B' }}>
        <Text variant="caption" color="rgba(255,255,255,0.6)">To 24/7 dispatch, Fleet manager</Text>
        <View style={{ marginTop: 10, paddingVertical: 14, paddingHorizontal: 16, borderRadius: 20, borderBottomRightRadius: 6, backgroundColor: '#2F6FEB' }}>
          <Text variant="body" color="#FFFFFF" style={{ lineHeight: 22 }}>{body}</Text>
        </View>
      </View>
    </SosFrame>
  );
}
