import { View } from 'react-native';
import { space, useTheme } from '@/theme';
import { Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { Card, ListGroup, ListRow, Note, Overline, StatusBadge, Text } from '@/components/ui';
import { credentials } from '@/data/sample';

export default function Licences() {
  const { c } = useTheme();
  const renew = credentials.filter((x) => x.status === 'renew');
  const current = credentials.filter((x) => x.status === 'current');
  return (
    <Screen title="Licences and tickets">
      {renew.map((x) => (
        <Card key={x.id} tone="warning" style={{ gap: space[3] }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <Text variant="label" style={{ fontSize: 17, flex: 1 }}>{x.name}</Text>
            <StatusBadge tone="warning">Renew now</StatusBadge>
          </View>
          <Text variant="caption" color={c.inkMuted} style={{ marginTop: -8 }}>{x.detail}</Text>
          {/* expo-image-picker: a photo of the new licence, uploaded to driver-photos and linked from credentials.photo_path. */}
          <Button icon="camera">Upload the new licence</Button>
        </Card>
      ))}
      <Overline>Current</Overline>
      <ListGroup>
        {current.map((x, i) => <ListRow key={x.id} first={i === 0} title={x.name} detail={x.detail} right={<StatusBadge tone="success">Current</StatusBadge>} />)}
      </ListGroup>
      <Note>These come from the dashboard. Your depot manager is reminded 30 days before anything expires.</Note>
    </Screen>
  );
}
