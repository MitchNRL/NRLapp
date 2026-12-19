import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { onPhoto, space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { PhotoHeader, PhotoOverline, PhotoScreen, PhotoTopBar } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { QuantityStepper } from '@/components/Pickers';
import { Icon } from '@/components/Icon';
import { SectionTitle, Text } from '@/components/ui';
import { todayShift } from '@/data/sample';

/** At a stop: crates and pallets returned (tap the number to type it), then complete. */
export default function AtStop() {
  const current = useApp((s) => s.current);
  // A fresh form for each stop, even when the screen is reused.
  return <StopForm key={current} />;
}

function StopForm() {
  const { c } = useTheme();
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
    else router.navigate('/job');
  };

  return (
    <PhotoScreen header={
      <PhotoHeader photo="sunrise" height={270} imageTop={-70} top={<PhotoTopBar back title={`Stop ${stop.seq} of ${stops.length}`} subtitle={todayShift.run} />}>
        {stop.arrivedAt ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <Icon name="check" size={14} strokeWidth={2.6} color={onPhoto.live} /><PhotoOverline tone="ok">Arrived {stop.arrivedAt}</PhotoOverline>
          </View>
        ) : <PhotoOverline>Stop {stop.seq}</PhotoOverline>}
        <Text variant="heading" color={onPhoto.ink} style={{ fontSize: 30, lineHeight: 34, marginTop: 4 }}>{stop.customer}</Text>
        <Text variant="body" color={onPhoto.muted} style={{ marginTop: 6 }}>{stop.note ? `${stop.note} · ` : ''}window {stop.window}</Text>
      </PhotoHeader>
    }>
      <SectionTitle right={<Text variant="caption" color={c.inkMuted}>What you’re taking back</Text>}>Returns</SectionTitle>
      <QuantityStepper label="Crates" value={crates} onChange={setCrates} quickAdd={[10, 50, 100]} />
      <QuantityStepper label="Pallets" help="Empty pallets" value={pallets} onChange={setPallets} />
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <Button variant="secondary" size="lg" icon="camera" style={{ flex: 1 }} onPress={() => router.push('/job/issue')}>Add photo</Button>
        <Button variant="secondary" size="lg" icon="alert" style={{ flex: 1 }} onPress={() => router.push('/job/issue')}>Report issue</Button>
      </View>
      <Button icon="check" onPress={done} style={{ marginTop: space[1] }}>Complete stop</Button>
    </PhotoScreen>
  );
}
