import { View } from 'react-native';
import { router } from 'expo-router';
import { space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { AppHeader, Screen } from '@/components/Chrome';
import { HoldToConfirm } from '@/components/Buttons';
import { ProgressRing } from '@/components/Job';
import { Card, StatTile, Text } from '@/components/ui';
import { todayShift } from '@/data/sample';

export default function FinishShift() {
  const { c } = useTheme();
  const stops = useApp((s) => s.stops);
  const current = useApp((s) => s.current);
  const clockOff = useApp((s) => s.clockOff);
  const crates = stops.reduce((n, s) => n + s.crates, 0);
  const pallets = stops.reduce((n, s) => n + s.pallets, 0);
  const done = Math.min(current, stops.length);
  return (
    <Screen tabs header={<AppHeader subtitle={`${todayShift.run} · ${done === stops.length ? `all ${stops.length} stops done` : `${done} of ${stops.length} stops`}`} title="Finish shift" />}
      footer={<HoldToConfirm label="Hold to clock off" doneLabel="Clocked off" icon="clock" onConfirm={() => { clockOff(); router.replace('/job/clocking-off'); }} />}>
      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: space[4] }}>
        <ProgressRing value={done} max={stops.length} center={`${done}/${stops.length}`} caption="stops" label={`${done} of ${stops.length} stops done`} />
        <View style={{ flex: 1, gap: 4 }}>
          <Text variant="title">{done === stops.length ? 'Every stop is done' : 'Some stops are left'}</Text>
          <Text variant="body" color={c.inkMuted}>Arrival times and returns are saved on this phone.</Text>
        </View>
      </Card>
      <View style={{ flexDirection: 'row', gap: space[3] }}>
        <StatTile label="Crates returned" value={crates} />
        <StatTile label="Pallets returned" value={pallets} />
      </View>
    </Screen>
  );
}
