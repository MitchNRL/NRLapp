import { Linking, View } from 'react-native';
import { router } from 'expo-router';
import { fonts, space } from '@/theme';
import { useApp } from '@/store/app';
import { LocationPill, SosButton, SosFrame } from '@/components/Sos';
import { Button } from '@/components/Buttons';
import { Icon } from '@/components/Icon';
import { Text } from '@/components/ui';
import { contacts, sosLabel } from '@/data/sample';

export default function SosSent() {
  const sos = useApp((s) => s.sos);
  const at = sos.sentAt ?? '';
  const rows: [string, string][] = [['24/7 dispatch', `Sent ${at}`], ['Fleet manager', `Sent ${at}`], ['Your location', '±8 m · shared']];
  return (
    <SosFrame label={`SOS sent · ${at}`} labelColor="#3DDC97" pill={<LocationPill text="Sharing location" />}
      bottom={
        <>
          <Button onPhoto icon="phone" onPress={() => Linking.openURL(`tel:${contacts[0]?.phone ?? ''}`)}>Call dispatch</Button>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <SosButton icon="camera" label="Add a photo" />
            <SosButton label="Back to home" onPress={() => router.dismiss()} />
          </View>
        </>
      }>
      <View style={{ width: 76, height: 76, borderRadius: 38, marginTop: space[8], backgroundColor: '#3DDC97', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="check" size={38} strokeWidth={2.6} color="#04150D" />
      </View>
      <Text variant="heading" color="#FFFFFF" style={{ marginTop: 22 }}>Help is on the way</Text>
      <Text variant="bodyLg" color="rgba(255,255,255,0.72)" style={{ marginTop: 6 }}>{sos.category ? `${sosLabel[sos.category]}. ` : ''}Stay with your phone, dispatch will call you.</Text>
      <View style={{ marginTop: 18, paddingHorizontal: 16, paddingVertical: 4, borderRadius: 24, backgroundColor: '#15171B' }}>
        {rows.map(([k, v], i) => (
          <View key={k} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 52, borderTopWidth: i ? 1 : 0, borderTopColor: 'rgba(255,255,255,0.07)' }}>
            <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: 'rgba(61,220,151,0.16)', alignItems: 'center', justifyContent: 'center' }}><Icon name="check" size={14} strokeWidth={3} color="#3DDC97" /></View>
            <Text variant="label" color="#FFFFFF" style={{ flex: 1, fontSize: 16, fontFamily: fonts.semibold }}>{k}</Text>
            <Text variant="body" color="#3DDC97" style={{ fontSize: 14 }}>{v}</Text>
          </View>
        ))}
      </View>
    </SosFrame>
  );
}
