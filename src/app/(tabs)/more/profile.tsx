import { useState } from 'react';
import { useTheme } from '@/theme';
import { Screen } from '@/components/Chrome';
import { AsyncButton } from '@/components/Buttons';
import { ListGroup, ListRow, Note, Overline, TextField } from '@/components/ui';
import { driver } from '@/data/sample';

export default function Profile() {
  useTheme();
  const [mobile, setMobile] = useState(driver.mobile);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  return (
    <Screen title="My profile">
      <ListGroup>
        <ListRow first title={driver.firstName} detail={`${driver.role} · ${driver.depot}`} />
        <ListRow title="Email" detail={driver.email} />
      </ListGroup>
      <Note>Your name, email and depot are changed by your depot manager.</Note>
      <Overline>Your mobile</Overline>
      <TextField label="Mobile" value={mobile} onChangeText={setMobile} keyboardType="phone-pad" autoComplete="tel" />
      <Overline>Emergency contact</Overline>
      <TextField label="Name" value={contactName} onChangeText={setContactName} placeholder="Who should we call?" />
      <TextField label="Phone" value={contactPhone} onChangeText={setContactPhone} keyboardType="phone-pad" placeholder="0400 000 000" />
      <AsyncButton icon="check" loadingLabel="Saving…" successLabel="Saved" onPress={() => new Promise((r) => setTimeout(r, 900))}>Save changes</AsyncButton>
    </Screen>
  );
}
