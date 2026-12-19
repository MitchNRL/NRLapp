import { View } from 'react-native';
import { fonts, space, useTheme } from '@/theme';
import { Screen } from '@/components/Chrome';
import { Icon } from '@/components/Icon';
import { Card, ListGroup, Note, StatusBadge, Text } from '@/components/ui';
import { timesheetWeek } from '@/data/sample';

/** Each shift's clock on and off, and the vehicles entered at clock off. */
export default function Timesheets() {
  const { c } = useTheme();
  return (
    <Screen title="Timesheets" subtitle={timesheetWeek.range}>
      <View style={{ flexDirection: 'row', gap: space[3] }}>
        <Card style={{ flex: 1 }}><Text variant="caption" color={c.inkMuted}>Worked so far</Text><Text numberOfLines={1} adjustsFontSizeToFit style={{ fontFamily: fonts.display, fontSize: 32, lineHeight: 38, marginTop: 6 }}>{timesheetWeek.worked}</Text></Card>
        <Card style={{ flex: 1 }}><Text variant="caption" color={c.inkMuted}>Shifts</Text><Text numberOfLines={1} style={{ fontFamily: fonts.display, fontSize: 32, lineHeight: 38, marginTop: 6 }}>{timesheetWeek.shifts}</Text></Card>
      </View>
      <ListGroup>
        {timesheetWeek.days.map((d, i) => (
          <View key={d.date} style={{ flexDirection: 'row', gap: 14, alignItems: 'flex-start', paddingVertical: 14, borderTopWidth: i ? 1 : 0, borderTopColor: c.line }}>
            <View style={{ width: 40 }}>
              <Text variant="overline" color={c.inkMuted}>{d.day}</Text>
              <Text style={{ fontFamily: fonts.display, fontSize: 24, lineHeight: 28 }}>{d.date}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: fonts.display, fontSize: 20, lineHeight: 24, fontVariant: ['tabular-nums'] }}>{d.times}</Text>
              <Text variant="caption" color={c.inkMuted}>{d.hours}</Text>
              <View style={{ flexDirection: 'row', gap: 6, marginTop: 6 }}>
                <View style={{ marginTop: 2 }}><Icon name="truck" size={14} /></View>
                <Text variant="caption" style={{ flex: 1 }}>{d.vehicles}</Text>
              </View>
            </View>
            <StatusBadge tone={d.status === 'approved' ? 'success' : 'warning'}>{d.status === 'approved' ? 'Approved' : 'Waiting'}</StatusBadge>
          </View>
        ))}
      </ListGroup>
      <Note>Times are your clock on and clock off. Vehicles are what you entered when you clocked off. If something is wrong, ask your depot manager to fix it in the dashboard.</Note>
    </Screen>
  );
}
