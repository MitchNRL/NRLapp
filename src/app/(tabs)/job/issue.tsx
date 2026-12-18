import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { radius, space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { BackHeader, Screen } from '@/components/Chrome';
import { AsyncButton } from '@/components/Buttons';
import { Icon } from '@/components/Icon';
import { OptionCard, Overline, Text, TextField } from '@/components/ui';
import { issueTypes } from '@/data/sample';

export default function ReportIssue() {
  const { c } = useTheme();
  const stop = useApp((s) => s.stops[Math.min(s.current, s.stops.length - 1)]);
  const [kind, setKind] = useState<string>(issueTypes[0]!.id);
  const [note, setNote] = useState('');
  return (
    <Screen tabs header={<BackHeader subtitle={stop ? `Stop ${stop.seq} · ${stop.customer}` : undefined} title="Report an issue" />}
      footer={
        <AsyncButton icon="check" loadingLabel="Sending report…" successLabel="Report sent"
          onPress={() => new Promise((r) => setTimeout(r, 1200)).then(() => setTimeout(() => router.back(), 700))}>
          Send report
        </AsyncButton>
      }>
      <Overline>What went wrong?</Overline>
      <View accessibilityRole="radiogroup" style={{ gap: space[2] }}>
        {issueTypes.map((t) => <OptionCard key={t.id} title={t.title} icon={t.icon} selected={kind === t.id} onSelect={() => setKind(t.id)} />)}
      </View>
      <Overline>Photos</Overline>
      <View style={{ flexDirection: 'row', gap: space[3], alignItems: 'center' }}>
        {/* expo-image-picker: launchCameraAsync({ quality: 0.7 }), resized to 1600 px, queued in the outbox. */}
        <Pressable accessibilityRole="button" accessibilityLabel="Add photo"
          style={{ width: 80, height: 80, borderRadius: radius.md, borderWidth: 1.5, borderStyle: 'dashed', borderColor: c.lineStrong, alignItems: 'center', justifyContent: 'center', gap: 2 }}>
          <Icon name="plus" size={24} color={c.accent} />
          <Text variant="caption" color={c.accent}>Photo</Text>
        </Pressable>
        <Text variant="caption" color={c.inkMuted} style={{ flex: 1 }}>A photo of the stock or the docket helps dispatch sort it out with the customer.</Text>
      </View>
      <TextField label="Note for dispatch" value={note} onChangeText={setNote} placeholder="Optional" multiline />
    </Screen>
  );
}
