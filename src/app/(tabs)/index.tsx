import { Pressable, ScrollView, View } from 'react-native';
import { router } from 'expo-router';
import { fonts, onPhoto, radius, space, useTheme } from '@/theme';
import { stopState, useApp, type Stop } from '@/store/app';
import { PhotoHeader, PhotoOverline, PhotoScreen, PhotoTopBar } from '@/components/Chrome';
import { Button, HoldToConfirm, RoundButton } from '@/components/Buttons';
import { Segments, hoursMinutes, useElapsed } from '@/components/Job';
import { Icon, type IconName } from '@/components/Icon';
import { ListGroup, ListRow, SectionTitle, StatTile, SystemBanner, Text } from '@/components/ui';
import { driver, leaveBalances, nextShift, rosterWeeks, todayShift } from '@/data/sample';

/** Home follows the driver's day: rest day, before the shift, on shift, finished. */
export default function Home() {
  const status = useApp((s) => s.shift.status);
  const restDay = useApp((s) => s.restDay);
  if (restDay && status === 'pre') return <RestDay />;
  if (status === 'on') return <OnShift />;
  if (status === 'done') return <Finished />;
  return <PreShift />;
}

const greeting = () => (new Date().getHours() >= 12 ? 'Afternoon' : 'Morning');

/* ---------------------------------------------------------------- before the shift */
function PreShift() {
  const explained = useApp((s) => s.locationExplained);
  const clockOn = useApp((s) => s.clockOn);
  const stops = useApp((s) => s.stops);
  return (
    <PhotoScreen header={
      <PhotoHeader photo="sunrise" height={520} top={<PhotoTopBar title={`${greeting()}, ${driver.firstName}`} subtitle={todayShift.date} />}>
        <PhotoOverline>Today · {todayShift.run}</PhotoOverline>
        <Text variant="heading" color={onPhoto.ink} style={{ marginTop: 6 }}>Shift starts</Text>
        <Text color={onPhoto.ink} style={{ fontFamily: fonts.display, fontSize: 84, lineHeight: 88, fontVariant: ['tabular-nums'] }}>{todayShift.start}</Text>
        <Text variant="body" color={onPhoto.muted}>{todayShift.depot} · {stops.length} stops · Until {todayShift.end}</Text>
        <View style={{ flexDirection: 'row', gap: space[3], marginTop: space[5] }}>
          <HoldToConfirm onPhoto style={{ flex: 1 }} label="Hold to clock on" doneLabel="Clocked on" icon="clock"
            onConfirm={() => { if (explained) clockOn(); else router.push('/location'); }} />
          <RoundButton onPhoto icon="list" label="Today’s run" onPress={() => router.navigate('/job')} />
        </View>
      </PhotoHeader>
    }>
      <SectionTitle right={<Link label={`${stops.length} stops`} onPress={() => router.navigate('/job')} />}>Today’s run</SectionTitle>
      <Shelf>{stops.slice(0, 6).map((s) => <StopTile key={s.seq} stop={s} />)}</Shelf>
      <NextWeek />
      <TodayTiles />
    </PhotoScreen>
  );
}

/* ---------------------------------------------------------------- on shift */
function OnShift() {
  const shift = useApp((s) => s.shift);
  const stops = useApp((s) => s.stops);
  const current = useApp((s) => s.current);
  const online = useApp((s) => s.online);
  const outbox = useApp((s) => s.outbox);
  const arrive = useApp((s) => s.arrive);
  const elapsed = useElapsed(shift.clockOnAt);
  const next = stops[current];
  return (
    <PhotoScreen header={
      <PhotoHeader photo="bluehour" height={520} top={
        <View style={{ gap: space[4] }}>
          <PhotoTopBar title={`${greeting()}, ${driver.firstName}`} subtitle={todayShift.date} />
          <View style={{ marginLeft: space[5], alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 8, height: 34, paddingHorizontal: 14, borderRadius: 17, backgroundColor: onPhoto.glass }}>
            <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: onPhoto.live }} />
            <Text variant="label" color={onPhoto.ink} style={{ fontSize: 14, fontVariant: ['tabular-nums'] }}>On shift · {elapsed}</Text>
          </View>
        </View>
      }>
        {next ? (
          <>
            {next.arrivedAt
              ? <PhotoOverline tone="ok">Arrived {next.arrivedAt} · stop {next.seq} of {stops.length}</PhotoOverline>
              : <PhotoOverline>Next stop · {next.seq} of {stops.length} · {next.window}</PhotoOverline>}
            <Text color={onPhoto.ink} style={{ fontFamily: fonts.bold, fontSize: 38, lineHeight: 42, letterSpacing: -1, marginTop: 6 }}>{next.customer}</Text>
            <Text variant="body" color={onPhoto.muted} style={{ marginTop: 6 }}>{next.address}{next.note ? ` · ${next.note}` : ''}</Text>
            <View style={{ marginTop: space[4] }}><Segments done={current} total={stops.length} /></View>
            <View style={{ flexDirection: 'row', gap: space[3], marginTop: space[4] }}>
              {next.arrivedAt
                ? <Button onPhoto style={{ flex: 1 }} icon="crate" onPress={() => router.navigate('/job/stop')}>Record returns</Button>
                : <Button onPhoto style={{ flex: 1 }} icon="mapPin" onPress={arrive}>I’ve arrived</Button>}
              <RoundButton onPhoto icon="list" label="The whole run" onPress={() => router.navigate('/job')} />
            </View>
          </>
        ) : (
          <>
            <PhotoOverline tone="ok">All {stops.length} stops done</PhotoOverline>
            <Text variant="heading" color={onPhoto.ink} style={{ marginTop: 6 }}>Time to clock off</Text>
            <Button onPhoto style={{ marginTop: space[4] }} icon="clock" onPress={() => router.navigate('/job/finish')}>Finish shift</Button>
          </>
        )}
      </PhotoHeader>
    }>
      {!online ? <SystemBanner kind="offline" title={`No signal · ${outbox} ${outbox === 1 ? 'change' : 'changes'} waiting`} detail="Saved on this phone. They send by themselves when you’re back in range." /> : null}
      {stops.slice(current + 1).length ? (
        <>
          <SectionTitle right={<Link label="Run" onPress={() => router.navigate('/job')} />}>Up next</SectionTitle>
          <Shelf>{stops.slice(current + 1, current + 7).map((s) => <StopTile key={s.seq} stop={s} />)}</Shelf>
        </>
      ) : null}
      <NextWeek />
      <TodayTiles />
    </PhotoScreen>
  );
}

/* ---------------------------------------------------------------- finished */
function Finished() {
  const { c } = useTheme();
  const shift = useApp((s) => s.shift);
  const stops = useApp((s) => s.stops);
  const resetDemo = useApp((s) => s.resetDemo);
  const crates = stops.reduce((n, s) => n + s.crates, 0);
  const pallets = stops.reduce((n, s) => n + s.pallets, 0);
  const off = shift.clockOffAt ? `${String(shift.clockOffAt.getHours()).padStart(2, '0')}:${String(shift.clockOffAt.getMinutes()).padStart(2, '0')}` : '';
  const stat = (label: string, value: string, wide?: boolean) => (
    <View style={{ flex: wide ? 1.5 : 1, alignItems: 'center', minWidth: 0 }}>
      <Text color={onPhoto.ink} numberOfLines={1} style={{ fontFamily: fonts.display, fontSize: 24, lineHeight: 28, fontVariant: ['tabular-nums'] }}>{value}</Text>
      <Text variant="caption" color="rgba(255,255,255,0.7)" style={{ fontSize: 12 }}>{label}</Text>
    </View>
  );
  return (
    <PhotoScreen header={
      <PhotoHeader photo="bluehour" height={380} imageTop={-20} top={<PhotoTopBar title={`Afternoon, ${driver.firstName}`} subtitle={todayShift.date} />}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Icon name="check" size={15} strokeWidth={3} color={onPhoto.live} />
          <PhotoOverline tone="ok">Shift complete · clocked off {off}</PhotoOverline>
        </View>
        <Text variant="heading" color={onPhoto.ink} style={{ marginTop: 6 }}>Nice work, {driver.firstName}.</Text>
        <View style={{ flexDirection: 'row', gap: 4, marginTop: space[4], paddingVertical: 14, paddingHorizontal: 8, borderRadius: 20, backgroundColor: onPhoto.glass }}>
          {stat('On shift', hoursMinutes(shift.clockOnAt, shift.clockOffAt), true)}{stat('Stops', String(stops.filter((s) => s.completedAt).length))}{stat('Crates', String(crates))}{stat('Pallets', String(pallets))}
        </View>
      </PhotoHeader>
    }>
      <ListGroup><ListRow first icon="check" iconTone="success" title="All records sent" detail="Timesheet, returns and vehicles" /></ListGroup>
      <Button variant="secondary" icon="clock" onPress={() => router.navigate('/more/timesheets')}>View timesheet</Button>
      <SectionTitle>Next shift</SectionTitle>
      <ListGroup>
        <ListRow first icon="calendar" title={`${nextShift.label} · ${nextShift.start} – ${nextShift.end}`} detail={`${nextShift.run} · ${todayShift.depot} · start moved earlier`} onPress={() => router.navigate('/roster')} />
      </ListGroup>
      <Button variant="ghost" icon="sync" onPress={resetDemo}>Start the demo shift again</Button>
      <Text variant="caption" color={c.inkSubtle} style={{ textAlign: 'center' }}>Demo only: resets today’s sample shift.</Text>
    </PhotoScreen>
  );
}

/* ---------------------------------------------------------------- rest day */
function RestDay() {
  return (
    <PhotoScreen header={
      <PhotoHeader photo="sunrise" height={380} imageTop={-20} top={<PhotoTopBar title={`Hi, ${driver.firstName}`} subtitle="Saturday 19 December" />}>
        <PhotoOverline>Rest day · next shift {nextShift.label}</PhotoOverline>
        <Text color={onPhoto.ink} style={{ fontFamily: fonts.display, fontSize: 72, lineHeight: 76, marginTop: 4, fontVariant: ['tabular-nums'] }}>{nextShift.start}</Text>
        <Text variant="body" color={onPhoto.muted}>Until {nextShift.end} · {nextShift.run} · {todayShift.depot}</Text>
        <Button onPhoto icon="calendar" style={{ marginTop: space[4] }} onPress={() => router.navigate('/roster')}>View roster</Button>
      </PhotoHeader>
    }>
      <View style={{ flexDirection: 'row', gap: space[3] }}>
        <StatTile label="Annual leave" value={leaveBalances.annual.days} unit="days" of={leaveBalances.annual.of} />
        <StatTile label="Rostered next week" value={38} unit="h" />
      </View>
      <SectionTitle>Updates</SectionTitle>
      <ListGroup>
        <ListRow first icon="calendar" title="Roster for 21–27 Dec is out" detail="Published yesterday at 16:10" onPress={() => router.navigate('/roster')} />
        <ListRow icon="plane" title="Leave approved" detail="Mon 4 – Wed 6 January" onPress={() => router.navigate('/leave')} />
      </ListGroup>
    </PhotoScreen>
  );
}

/* ---------------------------------------------------------------- shared pieces */
function Link({ label, onPress }: { label: string; onPress: () => void }) {
  const { c } = useTheme();
  return (
    <Pressable onPress={onPress} hitSlop={10} accessibilityRole="button" style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
      <Text variant="body" color={c.inkMuted}>{label}</Text>
      <Icon name="chevronRight" size={16} color={c.inkMuted} />
    </Pressable>
  );
}

function Shelf({ children }: { children: React.ReactNode }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginHorizontal: -space[4] }} contentContainerStyle={{ paddingHorizontal: space[4], gap: 10 }}>
      {children}
    </ScrollView>
  );
}

function StopTile({ stop }: { stop: Stop }) {
  const { c } = useTheme();
  const current = useApp((s) => s.current);
  const done = stopState(stop.seq - 1, current) === 'done';
  return (
    <Pressable onPress={() => router.navigate('/job')} accessibilityRole="button" accessibilityLabel={`Stop ${stop.seq}, ${stop.customer}, ${stop.window}`}
      style={{ width: 150, height: 132, borderRadius: 20, backgroundColor: c.surface1, borderWidth: 1, borderColor: c.line, padding: 14, opacity: done ? 0.55 : 1 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontFamily: fonts.display, fontSize: 26, lineHeight: 30, fontVariant: ['tabular-nums'] }}>{stop.window.slice(0, 5)}</Text>
        <View style={{ minWidth: 26, height: 22, paddingHorizontal: 6, borderRadius: 6, backgroundColor: c.lens, alignItems: 'center', justifyContent: 'center', transform: [{ skewX: '-14deg' }] }}>
          <Text variant="caption" color={c.inkMuted} style={{ fontFamily: fonts.bold, fontSize: 12, transform: [{ skewX: '14deg' }] }}>{stop.seq}</Text>
        </View>
      </View>
      <View style={{ flex: 1, justifyContent: 'flex-end' }}>
        <Text variant="label" numberOfLines={2} style={{ fontSize: 15, lineHeight: 19 }}>{stop.customer}</Text>
        <Text variant="caption" color={c.inkMuted} numberOfLines={1} style={{ fontSize: 12 }}>{stop.address}</Text>
      </View>
    </Pressable>
  );
}

function NextWeek() {
  const { c } = useTheme();
  const days = rosterWeeks[0]!.days.slice(0, 4);
  return (
    <>
      <SectionTitle right={<Link label="Roster" onPress={() => router.navigate('/roster')} />}>Next week</SectionTitle>
      <Shelf>
        {days.map((d) => (
          <Pressable key={d.date} onPress={() => router.navigate('/roster')} accessibilityRole="button" accessibilityLabel={`${d.day} ${d.date}${d.changed ? ', changed' : ''}`}
            style={{ width: 104, height: 120, borderRadius: 20, backgroundColor: c.surface1, borderWidth: 1, borderColor: c.line, padding: 12 }}>
            <Text variant="overline" color={d.changed ? c.warning : c.inkMuted} style={{ fontSize: 11 }}>{d.day}</Text>
            <Text style={{ fontFamily: fonts.display, fontSize: 28, lineHeight: 32 }}>{d.date}</Text>
            <View style={{ flex: 1, justifyContent: 'flex-end' }}>
              <Text variant="label" style={{ fontSize: 13, fontVariant: ['tabular-nums'] }}>{d.time?.slice(0, 5) ?? 'Off'}</Text>
              <Text variant="caption" color={d.changed ? c.warning : c.inkMuted} style={{ fontSize: 11 }} numberOfLines={1}>{d.changed ? 'Changed' : d.run?.split(' · ')[0]}</Text>
            </View>
          </Pressable>
        ))}
      </Shelf>
    </>
  );
}

function TodayTiles() {
  const { c } = useTheme();
  const status = useApp((s) => s.shift.status);
  const stops = useApp((s) => s.stops);
  const crates = stops.reduce((n, s) => n + s.crates, 0);
  const pallets = stops.reduce((n, s) => n + s.pallets, 0);
  const tile = (icon: IconName, title: string, detail: string, onPress: () => void) => (
    <Pressable key={title} onPress={onPress} accessibilityRole="button"
      style={{ width: 160, height: 120, borderRadius: 20, backgroundColor: c.surface1, borderWidth: 1, borderColor: c.line, padding: 14, justifyContent: 'space-between' }}>
      <View style={{ width: 36, height: 36, borderRadius: radius.md, backgroundColor: c.lens, alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={19} color={c.accent} strokeWidth={2} /></View>
      <View>
        <Text variant="label" style={{ fontSize: 15 }}>{title}</Text>
        <Text variant="caption" color={c.inkMuted} style={{ fontSize: 12 }}>{detail}</Text>
      </View>
    </Pressable>
  );
  return (
    <>
      <SectionTitle>Today</SectionTitle>
      <Shelf>
        {status === 'on' ? tile('crate', 'Returns so far', `${crates} crates · ${pallets} pallets`, () => router.navigate('/job')) : null}
        {tile('alert', 'Report an issue', 'Damage, access, short', () => router.navigate('/job/issue'))}
        {tile('phone', 'Call dispatch', '24/7', () => router.navigate('/more/documents'))}
      </Shelf>
    </>
  );
}
