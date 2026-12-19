import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { fonts, onPhoto, space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { PhotoHeader, PhotoOverline, PhotoScreen, PhotoTopBar } from '@/components/Chrome';
import { Button, HoldToConfirm } from '@/components/Buttons';
import { FleetPicker } from '@/components/Pickers';
import { StepChecklist, hoursMinutes } from '@/components/Job';
import { Icon } from '@/components/Icon';
import { Card, Text } from '@/components/ui';
import { driver, primeMovers, todayShift, trailers } from '@/data/sample';

/**
 * Finish shift: today's numbers, the vehicles used (entered here, at clock off), then hold to clock off.
 * Clocking off is locked until at least one prime mover and one trailer are ticked.
 */
export default function FinishShift() {
  const { c } = useTheme();
  const shift = useApp((s) => s.shift);
  const stops = useApp((s) => s.stops);
  const current = useApp((s) => s.current);
  const online = useApp((s) => s.online);
  const vehicles = useApp((s) => s.vehicles);
  const setVehicles = useApp((s) => s.setVehicles);
  const clockOff = useApp((s) => s.clockOff);
  const [step, setStep] = useState(-1);
  const crates = stops.reduce((n, s) => n + s.crates, 0);
  const pallets = stops.reduce((n, s) => n + s.pallets, 0);
  const done = Math.min(current, stops.length);
  const ready = vehicles.primeMovers.length > 0 && vehicles.trailers.length > 0;
  const missing = !vehicles.primeMovers.length && !vehicles.trailers.length ? 'Add your prime mover and trailer' : !vehicles.primeMovers.length ? 'Add your prime mover' : 'Add your trailer';

  useEffect(() => {
    if (step < 0 || step >= 4) return;
    const t = setTimeout(() => setStep((s) => s + 1), 900);
    return () => clearTimeout(t);
  }, [step]);

  const off = step >= 0;
  const steps = [
    { label: 'Stops saved on this phone' },
    { label: online ? 'Crate and pallet returns sent' : 'Returns waiting to send' },
    { label: 'Location sharing stopped' },
    { label: 'Clocked off · timesheet updated' },
  ];
  const stat = (label: string, value: string, wide?: boolean, last?: boolean) => (
    <View style={{ flex: wide ? 1.5 : 1, alignItems: 'center', borderRightWidth: last ? 0 : 1, borderRightColor: c.line, minWidth: 0 }}>
      <Text numberOfLines={1} style={{ fontFamily: fonts.display, fontSize: 22, lineHeight: 26, fontVariant: ['tabular-nums'] }}>{value}</Text>
      <Text variant="caption" color={c.inkMuted} style={{ fontSize: 12 }}>{label}</Text>
    </View>
  );

  return (
    <PhotoScreen header={
      <PhotoHeader photo="sunrise" height={262} imageTop={-96} top={<PhotoTopBar title="Finish shift" subtitle={`${todayShift.run} · ${todayShift.dateShort}`} />}>
        {off ? (
          <>
            <PhotoOverline tone="ok">Clocking off</PhotoOverline>
            <Text variant="heading" color={onPhoto.ink} style={{ marginTop: 6 }}>See you Monday.</Text>
            <Text variant="body" color={onPhoto.muted} style={{ marginTop: 6 }}>This finishes by itself, even without reception.</Text>
          </>
        ) : (
          <>
            <PhotoOverline>{done === stops.length ? `All ${stops.length} stops done` : `${done} of ${stops.length} stops done`}</PhotoOverline>
            <Text variant="heading" color={onPhoto.ink} style={{ marginTop: 6 }}>Nice work, {driver.firstName}.</Text>
            <Text variant="body" color={onPhoto.muted} style={{ marginTop: 6 }}>Check today’s numbers, then hold to clock off.</Text>
          </>
        )}
      </PhotoHeader>
    }>
      {off ? (
        <>
          <StepChecklist steps={steps} current={step} />
          {step >= 4 ? <Button onPress={() => { router.dismissAll(); router.navigate('/'); }}>Back to home</Button> : null}
        </>
      ) : (
        <>
          <Card style={{ flexDirection: 'row', paddingVertical: 14, paddingHorizontal: 4 }}>
            {stat('On shift', hoursMinutes(shift.clockOnAt), true)}{stat('Stops', `${done}/${stops.length}`)}{stat('Crates', String(crates))}{stat('Pallets', String(pallets), false, true)}
          </Card>
          <Card style={{ paddingVertical: 6 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 40 }}>
              <Text variant="label" style={{ fontSize: 17, fontFamily: fonts.bold }}>Vehicles used</Text>
              <Text variant="caption" color={c.inkSubtle} style={{ fontSize: 12 }}>Needed for your timesheet</Text>
            </View>
            <FleetPicker first label="Prime movers" icon="truck" prefix="Truck " options={primeMovers} value={vehicles.primeMovers}
              onChange={(ids) => setVehicles({ primeMovers: ids })} emptyHint="Tick every truck you drove today" />
            <FleetPicker label="Trailers" icon="layers" options={trailers} value={vehicles.trailers}
              onChange={(ids) => setVehicles({ trailers: ids })} emptyHint="Tick every trailer you towed today" />
          </Card>
          {ready ? (
            <HoldToConfirm label="Hold to clock off" doneLabel="Clocked off" icon="clock" onConfirm={() => { clockOff(); setStep(0); }} />
          ) : (
            <View accessibilityRole="alert" style={{ height: 56, borderRadius: 28, backgroundColor: c.warningSoft, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <Icon name="alert" size={18} color={c.warning} />
              <Text variant="label" color={c.warning} style={{ fontSize: 16 }}>{missing}</Text>
            </View>
          )}
        </>
      )}
      <View style={{ height: space[2] }} />
    </PhotoScreen>
  );
}
