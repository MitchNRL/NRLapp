import { useState } from 'react';
import { View } from 'react-native';
import { fonts, space, useTheme } from '@/theme';
import { BackHeader, Screen } from '@/components/Chrome';
import { AsyncButton } from '@/components/Buttons';
import { Card, KeyValue, Note, Overline, Text, TextField } from '@/components/ui';
import { driver } from '@/data/sample';

export default function Profile() {
  const { c } = useTheme();
  const [mobile, setMobile] = useState(driver.mobile);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  return (
    <Screen tabs header={<BackHeader subtitle="More" title="My profile" />}>
      <Card style={{ gap: space[3] }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[3] }}>
          <View style={{ width: 48, height: 48, borderRadius: 24, backgroundColor: c.accentSoft, alignItems: 'center', justifyContent: 'center' }}>
            <Text variant="title" color={c.accent} style={{ fontFamily: fonts.display }}>{driver.firstName[0]}</Text>
          </View>
          <View>
            <Text variant="title">{driver.firstName}</Text>
            <Text variant="body" color={c.inkMuted}>{driver.role} · {driver.depot}</Text>
          </View>
        </View>
        <KeyValue rows={[['Email', driver.email]]} />
      </Card>
      <TextField label="Mobile" value={mobile} onChangeText={setMobile} keyboardType="phone-pad" autoComplete="tel" />
      <Overline>Emergency contact</Overline>
      <TextField label="Name" value={contactName} onChangeText={setContactName} placeholder="Who should we call?" />
      <TextField label="Phone" value={contactPhone} onChangeText={setContactPhone} keyboardType="phone-pad" />
      <AsyncButton size="lg" icon="check" loadingLabel="Saving…" successLabel="Saved" onPress={() => new Promise((r) => setTimeout(r, 900))}>Save changes</AsyncButton>
      <Note>Your name, email and depot are changed by your depot manager.</Note>
    </Screen>
  );
}
