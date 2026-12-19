import { View } from 'react-native';
import { useTheme } from '@/theme';
import { Screen } from '@/components/Chrome';
import { ListGroup, ListRow, Note, Overline } from '@/components/ui';
import { notifications } from '@/data/sample';

export default function Notifications() {
  const { c } = useTheme();
  const dot = <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: c.accent }} />;
  return (
    <Screen title="Notifications" subtitle="2 new" tabs={false}>
      <Overline>New</Overline>
      <ListGroup>{notifications.fresh.map((n, i) => <ListRow key={n.id} first={i === 0} icon={n.icon} title={n.title} detail={n.detail} right={dot} />)}</ListGroup>
      <Overline>Earlier</Overline>
      <ListGroup>{notifications.earlier.map((n, i) => <ListRow key={n.id} first={i === 0} icon={n.icon} title={n.title} detail={n.detail} />)}</ListGroup>
      <Note>Notifications are kept for 30 days.</Note>
    </Screen>
  );
}
