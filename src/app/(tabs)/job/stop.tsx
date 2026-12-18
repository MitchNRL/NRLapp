import { useState } from 'react';
import { router } from 'expo-router';
import { useApp } from '@/store/app';
import { BackHeader, Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { StopCard } from '@/components/Job';
import { QuantityStepper } from '@/components/ui';
import { todayShift } from '@/data/sample';

/** At a stop: one customer, crates and pallets returned, then complete. */
export default function AtStop() {
  const stops = useApp((s) => s.stops);
  const current = useApp((s) => s.current);
  const complete = useApp((s) => s.completeStop);
  const stop = stops[current];
  const [crates, setCrates] = useState(stop?.crates ?? 0);
  const [pallets, setPallets] = useState(stop?.pallets ?? 0);
  if (!stop) return null;

  const done = () => {
    complete(crates, pallets);
    if (current + 1 >= stops.length) router.replace('/job/finish');
    else router.back();
  };

  return (
    <Screen tabs header={<BackHeader subtitle={todayShift.run} title={`Stop ${stop.seq} of ${stops.length}`} />}>
      <StopCard stop={stop} state="current">
        <QuantityStepper label="Crates returned" value={crates} onChange={setCrates} />
        <QuantityStepper label="Pallets returned" value={pallets} onChange={setPallets} />
        <Button size="hero" icon="check" onPress={done}>Complete stop</Button>
      </StopCard>
      <Button variant="secondary" icon="file" onPress={() => router.push('/job/issue')}>Add a note or report an issue</Button>
    </Screen>
  );
}
