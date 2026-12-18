import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { cardShadow, radius, space, useTheme } from '@/theme';
import { AppHeader, Screen } from '@/components/Chrome';
import { Note, SegmentedControl, StatusBadge, Text } from '@/components/ui';
import { rosterWeek } from '@/data/sample';

export default function RosterWeek() {
  const { c, name } = useTheme();
  const [view, setView] = useState<'Day' | 'Week' | 'Fortnight'>('Week');
  return (
    <Screen tabs header={<AppHeader subtitle={rosterWeek.range} title="Roster" />}>
      <SegmentedControl label="Roster view" options={['Day', 'Week', 'Fortnight']} value={view} onChange={setView} />
      {rosterWeek.days.map((d, i) => {
        const working = !!d.start;
        const row = (
          <>
            <View style={{ width: 44, alignItems: 'center' }}>
              <Text variant="overline" color={d.changed ? c.accent : c.inkMuted}>{d.day}</Text>
              <Text variant="displayMd" color={working ? c.ink : c.inkSubtle} style={{ fontVariant: ['tabular-nums'] }}>{d.date}</Text>
            </View>
            <View style={{ flex: 1 }}>
              {working ? (
                <>
                  <Text variant="label" style={{ fontSize: 17, fontVariant: ['tabular-nums'] }}>{d.start} – {d.end}</Text>
                  <Text variant="caption" color={c.inkMuted}>{d.run} · Wetherill Park</Text>
                </>
              ) : <Text variant="body" color={c.inkMuted}>Rest day</Text>}
            </View>
            {d.changed ? <StatusBadge tone="warning">Changed</StatusBadge> : null}
          </>
        );
        const base = { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space[4], paddingVertical: space[3], paddingHorizontal: space[4], borderRadius: radius.lg, borderWidth: d.changed ? 1.5 : 1, borderColor: d.changed ? c.accent : c.line };
        return working ? (
          <Pressable key={d.label} accessibilityRole="button" accessibilityLabel={`${d.label}, ${d.start} to ${d.end}${d.changed ? ', changed' : ''}`}
            onPress={() => router.push(`/roster/${i}`)}
            style={({ pressed }) => [base, { backgroundColor: pressed ? c.surface2 : c.surface1 }, cardShadow(name)]}>{row}</Pressable>
        ) : (
          <View key={d.label} style={[base, { backgroundColor: 'transparent' }]}>{row}</View>
        );
      })}
      <Note>{rosterWeek.hours}</Note>
    </Screen>
  );
}
