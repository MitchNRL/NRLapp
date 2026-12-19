import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { fonts, onPhoto, space, useTheme } from '@/theme';
import { PhotoHeader, PhotoOverline, PhotoScreen, PhotoTopBar } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { SegmentedControl, StatusBadge, Text } from '@/components/ui';
import { nextShift, rosterUpdated, rosterWeeks, todayShift, type RosterDay } from '@/data/sample';

/** The roster: next shift on the photo, then this week and next week, day by day. */
export default function Roster() {
  const { c } = useTheme();
  const [week, setWeek] = useState<'0' | '1'>('0');
  const [open, setOpen] = useState<string | null>('0-0');
  const W = rosterWeeks[Number(week)]!;
  return (
    <PhotoScreen header={
      <PhotoHeader photo="bluehour" height={300} imageTop={-40} top={<PhotoTopBar title="Roster" subtitle={rosterUpdated} />}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <PhotoOverline>Next shift · {nextShift.label}</PhotoOverline>
          {nextShift.changed ? <View style={{ height: 22, paddingHorizontal: 8, borderRadius: 11, backgroundColor: 'rgba(245,183,72,0.22)', justifyContent: 'center' }}><Text variant="overline" color="#F5B748" style={{ fontSize: 11 }}>Changed</Text></View> : null}
        </View>
        <Text color={onPhoto.ink} style={{ fontFamily: fonts.display, fontSize: 64, lineHeight: 66, marginTop: 4, fontVariant: ['tabular-nums'] }}>{nextShift.start}</Text>
        <Text variant="body" color={onPhoto.muted}>Until {nextShift.end} · {nextShift.run} · {todayShift.depot}</Text>
      </PhotoHeader>
    }>
      <SegmentedControl label="Week" options={['0', '1'] as const} labels={{ '0': 'This week', '1': 'Next week' }} value={week} onChange={(w) => { setWeek(w); setOpen(null); }} />
      <View style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', paddingHorizontal: 4, marginTop: space[1] }}>
        <Text variant="section">{W.range}</Text>
        <Text variant="caption" color={c.inkMuted}>{W.hours}</Text>
      </View>
      <View style={{ paddingHorizontal: 4 }}>
        {W.days.map((d, i) => <DayRow key={d.date} d={d} open={open === `${week}-${i}`} onToggle={() => setOpen(open === `${week}-${i}` ? null : `${week}-${i}`)} />)}
      </View>
    </PhotoScreen>
  );
}

function DayRow({ d, open, onToggle }: { d: RosterDay; open: boolean; onToggle: () => void }) {
  const { c } = useTheme();
  const date = (
    <View style={{ width: 44 }}>
      <Text variant="overline" color={c.inkMuted} style={{ fontSize: 13 }}>{d.day}</Text>
      <Text style={{ fontFamily: fonts.display, fontSize: 26, lineHeight: 30 }}>{d.date}</Text>
    </View>
  );
  return (
    <View style={{ borderBottomWidth: 1, borderBottomColor: c.line, opacity: d.off && !d.holiday ? 0.55 : 1 }}>
      {d.changed ? <View style={{ position: 'absolute', left: -16, top: 14, bottom: 14, width: 3, borderRadius: 2, backgroundColor: c.warning }} /> : null}
      {d.off ? (
        <View style={{ minHeight: 60, flexDirection: 'row', alignItems: 'center', gap: 16 }}>
          {date}
          <Text variant="label" style={{ flex: 1, fontSize: 16 }}>{d.off}</Text>
          {d.holiday ? <Text variant="caption" color={c.accent} style={{ fontFamily: fonts.semibold }}>Public holiday</Text> : null}
        </View>
      ) : (
        <>
          <Pressable onPress={() => { Haptics.selectionAsync(); onToggle(); }} accessibilityRole="button" accessibilityState={{ expanded: open }}
            style={{ minHeight: 72, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            {date}
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: fonts.display, fontSize: 22, lineHeight: 26, fontVariant: ['tabular-nums'] }}>{d.time}</Text>
              <Text variant="caption" color={c.inkMuted}>{d.run} · {d.hours}</Text>
            </View>
            {d.changed ? <StatusBadge tone="warning">Changed</StatusBadge> : null}
          </Pressable>
          {open ? (
            <View style={{ paddingLeft: 60, paddingBottom: 16, gap: 12 }}>
              {d.changed ? <Text variant="body" color={c.warning}>{d.changed}</Text> : null}
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                <Button variant="secondary" size="md" icon="calendar">Calendar</Button>
                <Button variant="secondary" size="md" icon="plane" onPress={() => router.navigate('/leave/new')}>Ask for leave</Button>
              </View>
            </View>
          ) : null}
        </>
      )}
    </View>
  );
}
