import { BackHeader, Screen } from '@/components/Chrome';
import { ListGroup, ListRow, Overline } from '@/components/ui';
import { contacts, documents } from '@/data/sample';

export default function Documents() {
  return (
    <Screen tabs header={<BackHeader subtitle="More" title="Documents" />}>
      <Overline>Contacts</Overline>
      <ListGroup>
        {contacts.map((k) => <ListRow key={k.id} icon={k.id === 'depot' ? 'mapPin' : 'phone'} title={k.title} detail={k.detail} />)}
      </ListGroup>
      <Overline>Documents</Overline>
      <ListGroup>
        {/* Opened from Supabase Storage through a short-lived signed URL. */}
        {documents.map((d) => <ListRow key={d.id} icon={d.icon} title={d.title} detail={d.detail} onPress={() => {}} />)}
      </ListGroup>
    </Screen>
  );
}
