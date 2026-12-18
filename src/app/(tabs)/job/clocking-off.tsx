import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { AppHeader, Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { StepChecklist } from '@/components/Job';
import { Card, Text } from '@/components/ui';
import { todayShift } from '@/data/sample';

/** Clocking off finishes by itself, step by step, even without reception. */
export default function ClockingOff() {
  const { c } = useTheme();
  const stops = useApp((s) => s.stops);
  const online = useApp((s) => s.online);
  const crates = stops.reduce((n, s) => n + s.crates, 0);
  const pallets = stops.reduce((n, s) => n + s.pallets, 0);
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (step >= 4) return;
    const t = setTimeout(() => setStep((s) => s + 1), 900);
    return () => clearTimeout(t);
  }, [step]);
  const steps = [
    { label: 'Stops saved on phone', detail: `${stops.length} of ${stops.length}` },
    { label: online ? 'Crate & pallet returns sent' : 'Returns waiting to send', detail: `${crates} crates · ${pallets} pallets` },
    { label: 'Location sharing stopped', detail: 'Stops when you’re clocked off' },
    { label: 'Clocked off', detail: 'Your timesheet is updated' },
  ];
  return (
    <Screen tabs header={<AppHeader subtitle={todayShift.run} title="Clocking off" />}>
      <Card><StepChecklist steps={steps} current={step} /></Card>
      <Text variant="body" color={c.inkMuted}>You can put your phone away. This finishes by itself, even without reception.</Text>
      <Button variant="secondary" onPress={() => { router.dismissAll(); router.navigate('/'); }}>Back to home</Button>
    </Screen>
  );
}
