import { Linking } from 'react-native';
import { router } from 'expo-router';
import { useApp } from '@/store/app';
import { BackHeader, Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { Confirmation } from '@/components/Job';
import { KeyValue } from '@/components/ui';
import { contacts, sosLabel } from '@/data/sample';

export default function SosSent() {
  const sos = useApp((s) => s.sos);
  const at = sos.sentAt ?? '';
  return (
    <Screen header={<BackHeader close danger sos={false} subtitle={sos.category ? sosLabel[sos.category] : undefined} title="SOS sent" onBack={() => router.dismiss()} />}>
      <Confirmation title="Help is on the way" text="Your alert reached dispatch. Stay with the truck if it’s safe to.">
        <KeyValue rows={[['24/7 dispatch', `Sent ${at}`], ['Fleet manager', `Sent ${at}`], ['Your location', '±8 m · shared']]} />
        <Button size="hero" icon="phone" onPress={() => Linking.openURL(`tel:${contacts[0]?.phone ?? ''}`)}>Call dispatch</Button>
      </Confirmation>
      <Button variant="secondary" icon="file">Add a photo or note</Button>
      <Button variant="ghost" onPress={() => router.dismiss()}>Back to home</Button>
    </Screen>
  );
}
