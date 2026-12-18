import { View } from 'react-native';
import { router } from 'expo-router';
import { space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { AppHeader, Screen } from '@/components/Chrome';
import { Button, HoldToConfirm } from '@/components/Buttons';
import { HeroCard, JobProgress, useElapsed } from '@/components/Job';
import { Icon } from '@/components/Icon';
import { Card, ListGroup, ListRow, Overline, StatTile, StatusBadge, SystemBanner, Text } from '@/components/ui';
import { driver, rosterWeek, todayShift } from '@/data/sample';

/** Home follows the driver's day: before the shift, on shift, and finished. */
export default function Home() {
  const status = useApp((s) => s.shift.status);
  const hour = new Date().getHours();
  const greeting = status === 'done' || hour >= 12 ? 'Afternoon' : 'Morning';
  return (
    <Screen tabs header={<AppHeader subtitle={todayShift.date} title={`${greeting}, ${driver.firstName}`} />}>
      {status === 'pre' ? <PreShift /> : status === 'on' ? <OnShift /> : <Finished />}
    </Screen>
  );
}

function Meta({ icon, text }: { icon: 'mapPin' | 'truck' | 'clock'; text: string }) {
  const { c } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <Icon name={icon} size={16} color={c.inkMuted} />
      <Text variant="body" color={c.inkMuted}>{text}</Text>
    </View>
  );
}

function PreShift() {
  const { c } = useTheme();
  const explained = useApp((s) => s.locationExplained);
  const clockOn = useApp((s) => s.clockOn);
  const stops = useApp((s) => s.stops);
  return (
    <>
      <HeroCard>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Overline>Today’s shift</Overline>
          <StatusBadge tone="warning">Starts at {todayShift.start}</StatusBadge>
        </View>
        <Text variant="displayMd">{todayShift.run}</Text>
        <View style={{ gap: 6 }}>
          <View style={{ flexDirection: 'row', gap: space[4] }}><Meta icon="mapPin" text={todayShift.depot} /><Meta icon="truck" text={todayShift.truck} /></View>
          <Meta icon="clock" text={`${todayShift.start} – ${todayShift.end}`} />
        </View>
        <HoldToConfirm label="Hold to clock on" doneLabel="Clocked on" icon="clock"
          onConfirm={() => { if (explained) { clockOn(); } else { router.push('/location'); } }} />
      </HeroCard>
      <Overline>Today’s run</Overline>
      <Card style={{ gap: 6 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text variant="label" style={{ fontSize: 17 }}>{stops.length} stops</Text>
          <Text variant="body" color={c.inkMuted}>about 9 h</Text>
        </View>
        <Text variant="body" color={c.inkMuted}>First stop: <Text variant="label">{stops[0]?.customer}</Text>, {stops[0]?.window}</Text>
        <Text variant="body" color={c.inkMuted}>Pre-start check: on the Navman, as usual</Text>
      </Card>
      <Updates />
    </>
  );
}

function OnShift() {
  const { c } = useTheme();
  const shift = useApp((s) => s.shift);
  const stops = useApp((s) => s.stops);
  const current = useApp((s) => s.current);
  const online = useApp((s) => s.online);
  const outbox = useApp((s) => s.outbox);
  const elapsed = useElapsed(shift.clockOnAt);
  const next = stops[current];
  return (
    <>
      {!online ? <SystemBanner kind="offline" title={`No signal · ${outbox} ${outbox === 1 ? 'change' : 'changes'} waiting`} detail={`Saved on this phone. ${outbox === 1 ? 'It sends' : 'They send'} when you’re back in range.`} /> : null}
      <HeroCard live>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Overline>On shift</Overline>
          <StatusBadge tone="accent">Tracking on</StatusBadge>
        </View>
        <Text variant="displayXl" accessibilityLabel={`On shift for ${elapsed}`}>{elapsed}</Text>
        <JobProgress done={current} total={stops.length} eta={`Finish ≈ ${todayShift.end}`} />
        {next ? (
          <View style={{ flexDirection: 'row', gap: space[3], alignItems: 'center', backgroundColor: c.surface2, borderRadius: 12, padding: space[3] }}>
            <Icon name="navigation" size={20} color={c.accent} />
            <View style={{ flex: 1 }}>
              <Text variant="caption" color={c.inkMuted}>Next stop</Text>
              <Text variant="label" style={{ fontSize: 16 }}>{next.customer}</Text>
              <Text variant="caption" color={c.inkMuted}>{next.address}</Text>
            </View>
          </View>
        ) : null}
        <Button size="hero" iconRight="arrowRight" onPress={() => router.navigate('/job')}>Open job</Button>
      </HeroCard>
      <Overline>Quick actions</Overline>
      <ListGroup>
        <ListRow icon="alert" title="Report a delivery issue" detail="Damaged stock, no access, short delivery" onPress={() => router.push('/job/issue')} />
        <ListRow icon="phone" title="Call dispatch" detail="24/7 · tap to call" chevron={false} />
      </ListGroup>
    </>
  );
}

function Finished() {
  const { c } = useTheme();
  const shift = useApp((s) => s.shift);
  const stops = useApp((s) => s.stops);
  const resetDemo = useApp((s) => s.resetDemo);
  const mins = shift.clockOnAt && shift.clockOffAt ? Math.round((shift.clockOffAt.getTime() - shift.clockOnAt.getTime()) / 60000) : 0;
  const off = shift.clockOffAt ? `${String(shift.clockOffAt.getHours()).padStart(2, '0')}:${String(shift.clockOffAt.getMinutes()).padStart(2, '0')}` : '–';
  const next = rosterWeek.days[0];
  return (
    <>
      <SystemBanner kind="synced" title="All records sent" detail={`Last sync ${off}`} />
      <HeroCard>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Overline>Shift complete</Overline>
          <StatusBadge tone="success">Synced</StatusBadge>
        </View>
        <Text variant="displayMd">Nice work, {driver.firstName}.</Text>
        <View style={{ flexDirection: 'row', gap: space[2] }}>
          {[[`${Math.floor(mins / 60)}h ${mins % 60}m`, 'On shift'], [String(stops.length), 'Stops'], [off, 'Clocked off']].map(([v, l]) => (
            <View key={l} style={{ flex: 1, backgroundColor: c.surface2, borderRadius: 12, padding: space[3] }}>
              <Text variant="title" style={{ fontVariant: ['tabular-nums'] }}>{v}</Text>
              <Text variant="caption" color={c.inkMuted}>{l}</Text>
            </View>
          ))}
        </View>
        <Button variant="secondary" icon="sync" onPress={resetDemo}>Start the demo shift again</Button>
      </HeroCard>
      <Overline>Next shift</Overline>
      <ListGroup>
        <ListRow icon="calendar" title={`${next?.label} · ${next?.start} – ${next?.end}`} detail={`${next?.run} · ${todayShift.depot}`} onPress={() => router.navigate('/roster/0')} />
      </ListGroup>
    </>
  );
}

function Updates() {
  return (
    <>
      <Overline>Updates</Overline>
      <ListGroup>
        <ListRow icon="calendar" title="Roster for 22–28 Dec is out" detail="Published yesterday at 16:10" onPress={() => router.navigate('/roster')} />
        <ListRow icon="plane" title="Leave approved" detail="Mon 5 – Wed 7 January" onPress={() => router.navigate('/leave')} />
      </ListGroup>
      <View style={{ flexDirection: 'row', gap: space[3] }}>
        <StatTile label="Annual leave" value={12.5} unit="days" of={20} />
        <StatTile label="Hours this week" value={38} unit="h" />
      </View>
    </>
  );
}
