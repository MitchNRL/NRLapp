import { View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { radius, space, useTheme } from '@/theme';
import { BackHeader, Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { Card, ListGroup, ListRow, Overline, StatusBadge, Text } from '@/components/ui';
import { rosterWeek, run214 } from '@/data/sample';

export default function RosterShift() {
  const { c } = useTheme();
  const { day } = useLocalSearchParams<{ day: string }>();
  const d = rosterWeek.days[Number(day)] ?? rosterWeek.days[0]!;
  return (
    <Screen tabs header={<BackHeader subtitle="Roster" title={d.label} />}>
      <Card style={{ gap: space[2], padding: space[5] }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Overline>Shift</Overline>
          {d.changed ? <StatusBadge tone="warning">Changed</StatusBadge> : null}
        </View>
        <Text variant="displayLg" style={{ fontVariant: ['tabular-nums'] }}>{d.start} – {d.end}</Text>
        <Text variant="body" color={c.inkMuted}>9 h · {d.run} · {run214.length} stops</Text>
      </Card>
      {d.changed ? (
        <View style={{ borderRadius: radius.md, backgroundColor: c.warningSoft, padding: space[4] }}>
          <Text variant="label" color={c.warning}>What changed</Text>
          <Text variant="body">{d.changed}</Text>
        </View>
      ) : null}
      <ListGroup>
        <ListRow icon="mapPin" title="Wetherill Park depot" detail="Depot address from the dashboard" />
        <ListRow icon="truck" title={d.run ?? ''} detail={`${run214.length} stops · first at ${run214[0]?.window}`} />
        <ListRow icon="phone" title="Call the depot" detail="Questions about this shift" />
      </ListGroup>
      {/* expo-calendar: Calendar.createEventAsync() on the default calendar. */}
      <Button variant="secondary" icon="calendar">Add to my calendar</Button>
    </Screen>
  );
}
