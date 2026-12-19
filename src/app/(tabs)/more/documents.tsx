import { Linking } from 'react-native';
import { Screen } from '@/components/Chrome';
import { ListGroup, ListRow, Overline, StatusBadge } from '@/components/ui';
import { contacts, documents } from '@/data/sample';

export default function Documents() {
  return (
    <Screen title="Documents and contacts">
      <Overline>Contacts</Overline>
      <ListGroup>
        {contacts.map((x, i) => (
          <ListRow key={x.id} first={i === 0} icon={x.id === 'depot' ? 'mapPin' : 'phone'} title={x.title} detail={x.detail}
            right={x.id === 'depot' ? undefined : <StatusBadge tone="accent">Call</StatusBadge>} onPress={() => Linking.openURL(`tel:${x.phone}`)} />
        ))}
      </ListGroup>
      <Overline>Documents</Overline>
      <ListGroup>
        {documents.map((x, i) => <ListRow key={x.id} first={i === 0} icon={x.icon} title={x.title} detail={x.detail} onPress={() => {}} />)}
      </ListGroup>
    </Screen>
  );
}
