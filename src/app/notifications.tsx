import { BackHeader, Screen } from '@/components/Chrome';
import { ListGroup, ListRow, Note, Overline } from '@/components/ui';
import { notifications } from '@/data/sample';

export default function Notifications() {
  return (
    <Screen header={<BackHeader subtitle="2 new" title="Notifications" />}>
      <Overline>New</Overline>
      <ListGroup>{notifications.fresh.map((n) => <ListRow key={n.id} icon={n.icon} title={n.title} detail={n.detail} />)}</ListGroup>
      <Overline>Earlier</Overline>
      <ListGroup>{notifications.earlier.map((n) => <ListRow key={n.id} icon={n.icon} title={n.title} detail={n.detail} />)}</ListGroup>
      <Note>Notifications are kept for 30 days.</Note>
    </Screen>
  );
}
