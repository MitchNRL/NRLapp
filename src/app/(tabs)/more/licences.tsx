import { View } from 'react-native';
import { space, useTheme } from '@/theme';
import { BackHeader, Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { Card, Note, StatusBadge, Text } from '@/components/ui';
import { credentials } from '@/data/sample';

export default function Licences() {
  const { c } = useTheme();
  return (
    <Screen tabs header={<BackHeader subtitle="More" title="Licences" />}>
      {credentials.map((l) => (
        <View key={l.id} style={{ gap: space[3] }}>
          <Card accent={l.status === 'renew' ? 'warning' : undefined} style={{ flexDirection: 'row', gap: space[3], alignItems: 'flex-start' }}>
            <View style={{ flex: 1 }}>
              <Text variant="label" style={{ fontSize: 16 }}>{l.name}</Text>
              <Text variant="body" color={c.inkMuted}>{l.detail}</Text>
            </View>
            <StatusBadge tone={l.status === 'renew' ? 'warning' : 'success'}>{l.status === 'renew' ? 'Renew now' : 'Current'}</StatusBadge>
          </Card>
          {/* expo-image-picker: photo of the new card, uploaded to Storage; a manager verifies it in the dashboard. */}
          {l.status === 'renew' ? <Button variant="secondary" icon="idCard">Upload the new licence</Button> : null}
        </View>
      ))}
      <Note>These come from the dashboard. Your depot manager is reminded 30 days before anything expires.</Note>
    </Screen>
  );
}
