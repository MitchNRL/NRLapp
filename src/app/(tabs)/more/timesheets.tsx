import { View } from 'react-native';
import { space, useTheme } from '@/theme';
import { BackHeader, Screen } from '@/components/Chrome';
import { Card, Note, StatTile, StatusBadge, Text } from '@/components/ui';
import { timesheetWeek } from '@/data/sample';

export default function Timesheets() {
  const { c } = useTheme();
  return (
    <Screen tabs header={<BackHeader subtitle={timesheetWeek.range} title="Timesheets" />}>
      <View style={{ flexDirection: 'row', gap: space[3] }}>
        <StatTile label="Worked so far" value={timesheetWeek.worked} />
        <StatTile label="Shifts" value={timesheetWeek.shifts} />
      </View>
      {timesheetWeek.days.map((d) => (
        <Card key={d.date} style={{ flexDirection: 'row', alignItems: 'center', gap: space[4] }}>
          <View style={{ width: 44, alignItems: 'center' }}>
            <Text variant="overline" color={c.inkMuted}>{d.day}</Text>
            <Text variant="displayMd">{d.date}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text variant="label" style={{ fontSize: 17, fontVariant: ['tabular-nums'] }}>{d.times}</Text>
            <Text variant="caption" color={c.inkMuted}>{d.hours}</Text>
          </View>
          <StatusBadge tone={d.status === 'approved' ? 'success' : 'warning'}>{d.status === 'approved' ? 'Approved' : 'Waiting'}</StatusBadge>
        </Card>
      ))}
      <Note>Times are your clock on and clock off. If one is wrong, ask your depot manager to correct it in the dashboard.</Note>
    </Screen>
  );
}
