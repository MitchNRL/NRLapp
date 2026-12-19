import { View } from 'react-native';
import { router } from 'expo-router';
import { fonts, onPhoto, radius, space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { PhotoHeader, PhotoOverline, PhotoScreen, PhotoTopBar } from '@/components/Chrome';
import { Button, HoldToConfirm, RoundButton } from '@/components/Buttons';
import { Segments, useElapsed } from '@/components/Job';
import { Icon } from '@/components/Icon';
import { Card, SectionTitle, StatusBadge, SystemBanner, Text } from '@/components/ui';
import { todayShift } from '@/data/sample';

/** The run: progress on the photo, the next stop, and the stops still to go. */
export default function RunOverview() {
  const { c } = useTheme();
  const shift = useApp((s) => s.shift);
  const stops = useApp((s) => s.stops);
  const current = useApp((s) => s.current);
  const online = useApp((s) => s.online);
  const outbox = useApp((s) => s.outbox);
  const arrive = useApp((s) => s.arrive);
  const clockOn = useApp((s) => s.clockOn);
  const explained = useApp((s) => s.locationExplained);
  const elapsed = useElapsed(shift.clockOnAt);
  const next = stops[current];
  const left = stops.length - current;
  const on = shift.status === 'on';

  return (
    <PhotoScreen header={
      <PhotoHeader photo="bluehour" height={368} imageTop={-8} top={<PhotoTopBar title={todayShift.run} subtitle={`${todayShift.depot} depot`} />}>
        {on ? <PhotoOverline live>On shift · {elapsed}</PhotoOverline> : <PhotoOverline>{shift.status === 'done' ? 'Shift finished' : `Starts ${todayShift.start}`}</PhotoOverline>}
        <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 10, marginTop: 4 }}>
          <Text color={onPhoto.ink} style={{ fontFamily: fonts.display, fontSize: 60, lineHeight: 62, fontVariant: ['tabular-nums'] }}>
            {current}<Text color="rgba(255,255,255,0.55)" style={{ fontFamily: fonts.display, fontSize: 60, lineHeight: 62 }}> / {stops.length}</Text>
          </Text>
          <Text variant="label" color="rgba(255,255,255,0.85)" style={{ fontSize: 17 }}>stops done</Text>
        </View>
        <View style={{ marginTop: 12 }}><Segments done={current} total={stops.length} /></View>
        <Text variant="body" color={onPhoto.muted} style={{ marginTop: 10 }}>{left} to go · finish ≈ {todayShift.end}</Text>
      </PhotoHeader>
    }>
      {!online && on ? <SystemBanner kind="offline" title={`No signal · ${outbox} ${outbox === 1 ? 'change' : 'changes'} waiting`} detail="Saved on this phone. They send by themselves when you’re back in range." /> : null}

      {shift.status === 'pre' ? (
        <Card style={{ gap: space[3] }}>
          <Text variant="label" style={{ fontSize: 17 }}>Clock on to start the run</Text>
          <HoldToConfirm label="Hold to clock on" doneLabel="Clocked on" icon="clock" onConfirm={() => { if (explained) clockOn(); else router.push('/location'); }} />
        </Card>
      ) : null}

      {on && next ? (
        <Card style={{ padding: 18 }}>
          {next.arrivedAt
            ? <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}><Icon name="check" size={14} strokeWidth={2.6} color={c.success} /><Text variant="overline" color={c.success}>Arrived · stop {next.seq}</Text></View>
            : <Text variant="overline" color={c.accent}>Next · stop {next.seq}</Text>}
          <Text variant="section" style={{ fontSize: 24, lineHeight: 30, marginTop: 6 }}>{next.customer}</Text>
          <Text variant="body" color={c.inkMuted} style={{ marginTop: 4 }}>{next.window}{next.note ? ` · ${next.note}` : ''} · {next.address}</Text>
          <View style={{ flexDirection: 'row', gap: 10, marginTop: space[4] }}>
            {next.arrivedAt
              ? <Button style={{ flex: 1 }} icon="crate" onPress={() => router.push('/job/stop')}>Record returns</Button>
              : <Button style={{ flex: 1 }} icon="mapPin" onPress={arrive}>I’ve arrived</Button>}
            <RoundButton icon="phone" label="Call the site" />
          </View>
        </Card>
      ) : null}

      {on && !next ? (
        <Card style={{ gap: space[3] }}>
          <Text variant="section">All stops done</Text>
          <Button icon="clock" onPress={() => router.push('/job/finish')}>Finish shift</Button>
        </Card>
      ) : null}

      <SectionTitle right={current > 0 ? <StatusBadge>{`${current} done`}</StatusBadge> : undefined}>Still to go</SectionTitle>
      <View style={{ paddingHorizontal: 4 }}>
        {stops.slice(on ? current + 1 : current).map((s) => (
          <View key={s.seq} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 60, borderBottomWidth: 1, borderBottomColor: c.line }}>
            <View style={{ width: 30, height: 26, borderRadius: 7, backgroundColor: c.lens, alignItems: 'center', justifyContent: 'center', transform: [{ skewX: '-14deg' }] }}>
              <Text variant="caption" color={c.inkMuted} style={{ fontFamily: fonts.bold, transform: [{ skewX: '14deg' }] }}>{s.seq}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text variant="label" numberOfLines={1} style={{ fontSize: 16, lineHeight: 21 }}>{s.customer}</Text>
              <Text variant="caption" color={c.inkMuted}>{s.address}</Text>
            </View>
            <Text style={{ fontFamily: fonts.display, fontSize: 20, lineHeight: 24, fontVariant: ['tabular-nums'] }}>{s.window.slice(0, 5)}</Text>
          </View>
        ))}
      </View>
      <View style={{ height: radius.sm }} />
    </PhotoScreen>
  );
}
