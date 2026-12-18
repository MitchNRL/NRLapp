import { router } from 'expo-router';
import { useApp, stopState } from '@/store/app';
import { AppHeader, Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { JobProgress, StopCard } from '@/components/Job';
import { Card, SystemBanner } from '@/components/ui';
import { todayShift } from '@/data/sample';

/** The run overview: every stop in its fixed order, with the next one ready to start. */
export default function JobRun() {
  const status = useApp((s) => s.shift.status);
  const stops = useApp((s) => s.stops);
  const current = useApp((s) => s.current);
  const online = useApp((s) => s.online);
  const outbox = useApp((s) => s.outbox);
  const arrive = useApp((s) => s.arrive);
  const allDone = current >= stops.length;

  return (
    <Screen tabs header={<AppHeader subtitle={`${stops.length} stops · ${todayShift.depot} depot`} title={todayShift.run} />}>
      {status === 'pre' ? (
        <SystemBanner kind="tracking" title="Not clocked on yet" detail="Hold to clock on from Home to start the run" />
      ) : !online ? (
        <SystemBanner kind="offline" title={`No signal · ${outbox} ${outbox === 1 ? 'change' : 'changes'} waiting`} detail={`Saved on this phone. ${outbox === 1 ? 'It sends' : 'They send'} when you’re back in range.`} />
      ) : status === 'on' ? (
        <SystemBanner kind="tracking" title="Location sharing on" detail="Until you clock off" />
      ) : (
        <SystemBanner kind="synced" title="Shift finished" detail="All records sent" />
      )}
      <Card><JobProgress done={Math.min(current, stops.length)} total={stops.length} eta={`Finish ≈ ${todayShift.end}`} /></Card>
      {status === 'on' && allDone ? (
        <Button size="hero" icon="clock" onPress={() => router.push('/job/finish')}>Finish shift</Button>
      ) : null}
      {stops.map((stop, i) => {
        const state = stopState(i, current);
        return (
          <StopCard key={stop.seq} stop={stop} state={state}>
            {state === 'current' && status === 'on' ? (
              stop.arrivedAt ? (
                <Button size="hero" icon="check" onPress={() => router.push('/job/stop')}>Record returns</Button>
              ) : (
                <Button size="hero" icon="mapPin" onPress={() => { arrive(); router.push('/job/stop'); }}>I’ve arrived</Button>
              )
            ) : null}
          </StopCard>
        );
      })}
    </Screen>
  );
}
