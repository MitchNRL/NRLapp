import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { Confirmation } from '@/components/Job';
import { Icon } from '@/components/Icon';
import { ListGroup, Overline, RadioRow, Text, TextField } from '@/components/ui';
import { issueTypes } from '@/data/sample';

/** Report a problem at the current stop: what went wrong, a photo, a note. */
export default function ReportIssue() {
  const { c } = useTheme();
  const stop = useApp((s) => s.stops[Math.min(s.current, s.stops.length - 1)]);
  const [kind, setKind] = useState<string>(issueTypes[0]!.id);
  const [note, setNote] = useState('');
  const [photo, setPhoto] = useState(false);
  const [state, setState] = useState<'form' | 'sending' | 'sent'>('form');
  const send = () => { setState('sending'); setTimeout(() => setState('sent'), 1100); };

  if (state === 'sent') {
    return (
      <Screen title={undefined} sos>
        <Confirmation title="Report sent" text="Dispatch has it and will sort it out with the customer. You can carry on with the stop.">
          <Button onPress={() => router.back()}>Back to the stop</Button>
        </Confirmation>
      </Screen>
    );
  }
  return (
    <Screen title="Report an issue" subtitle={stop ? `Stop ${stop.seq} · ${stop.customer}` : undefined}>
      <Overline>What went wrong?</Overline>
      <ListGroup>
        {issueTypes.map((t, i) => <RadioRow key={t.id} first={i === 0} title={t.title} icon={t.icon} selected={kind === t.id} onSelect={() => setKind(t.id)} />)}
      </ListGroup>
      <Overline>Photo and note</Overline>
      {/* expo-image-picker: launchCameraAsync({ quality: 0.7 }), resized to 1600 px, queued in the outbox. */}
      <Pressable onPress={() => setPhoto(true)} accessibilityRole="button" accessibilityLabel={photo ? 'Photo added' : 'Add photo'}
        style={{ flexDirection: 'row', alignItems: 'center', gap: space[3], padding: space[3], borderRadius: 20, backgroundColor: c.buttonFill }}>
        <View style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: photo ? c.success : c.lens, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={photo ? 'check' : 'camera'} size={24} strokeWidth={2} color={photo ? '#04150D' : c.ink} />
        </View>
        <Text variant="label" style={{ fontSize: 16, flex: 1 }}>{photo ? 'Photo added' : 'Add a photo of the stock or docket'}</Text>
      </Pressable>
      <TextField label="Note for dispatch (optional)" value={note} onChangeText={setNote} multiline />
      <Button onPress={send} loading={state === 'sending'} style={{ marginTop: space[2] }}>{state === 'sending' ? 'Sending to dispatch…' : 'Send report'}</Button>
    </Screen>
  );
}
