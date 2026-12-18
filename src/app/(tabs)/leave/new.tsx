import { useState } from 'react';
import { View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { radius, space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { BackHeader, Screen } from '@/components/Chrome';
import { AsyncButton } from '@/components/Buttons';
import { OptionCard, Text, TextField } from '@/components/ui';
import { leaveBalances, leaveTypes, type LeaveType } from '@/data/sample';

export default function NewLeave() {
  const { c } = useTheme();
  const { type = 'annual' } = useLocalSearchParams<{ type?: LeaveType }>();
  const request = useApp((s) => s.requestLeave);
  const t = leaveTypes.find((x) => x.id === type) ?? leaveTypes[0]!;
  // Sample dates. Build step 4 swaps these for date pickers and counts working days from the roster.
  const [first, setFirst] = useState('Mon 12 Jan');
  const [last, setLast] = useState('Fri 16 Jan');
  const [note, setNote] = useState('');
  const days = 5;
  const left = type === 'annual' ? leaveBalances.annual.days - days : type === 'personal' ? leaveBalances.personal.days - days : undefined;

  const submit = () =>
    new Promise((r) => setTimeout(r, 1200)).then(() => {
      request(type, first, last, days);
      setTimeout(() => router.replace({ pathname: '/leave/sent', params: { type, first, last, days: String(days) } }), 600);
    });

  return (
    <Screen tabs header={<BackHeader subtitle="Leave" title="New request" />}
      footer={<AsyncButton icon="check" loadingLabel="Sending request…" successLabel="Request sent" onPress={submit}>Submit request</AsyncButton>}>
      <Text variant="label">Type</Text>
      <OptionCard title={t.title} detail={t.detail} icon="plane" selected onSelect={() => router.push('/leave/type')} />
      <View style={{ flexDirection: 'row', gap: space[3] }}>
        <View style={{ flex: 1 }}><TextField label="First day" value={first} onChangeText={setFirst} /></View>
        <View style={{ flex: 1 }}><TextField label="Last day" value={last} onChangeText={setLast} /></View>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', borderRadius: radius.md, backgroundColor: c.surface2, padding: space[3], paddingHorizontal: space[4] }}>
        <Text variant="body" color={c.inkMuted}>{days} working days</Text>
        {left !== undefined ? <Text variant="label">{left} days left after this</Text> : null}
      </View>
      <TextField label="Note for your manager" value={note} onChangeText={setNote} placeholder="Optional" multiline />
    </Screen>
  );
}
