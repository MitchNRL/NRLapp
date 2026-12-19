import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { fonts, space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { Confirmation } from '@/components/Job';
import { Card, Text } from '@/components/ui';
import { leaveBalances, leaveCalendar, type LeaveType } from '@/data/sample';

const TYPES: { id: LeaveType; label: string }[] = [{ id: 'annual', label: 'Annual' }, { id: 'personal', label: 'Personal / sick' }, { id: 'unpaid', label: 'Unpaid' }];
const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/** One screen: pick the type, tap the first and last day, send. Working days skip weekends and public holidays. */
export default function NewLeave() {
  const { c } = useTheme();
  const request = useApp((s) => s.requestLeave);
  const [kind, setKind] = useState<LeaveType>('annual');
  const [a, setA] = useState(11);
  const [b, setB] = useState<number | null>(15);
  const [state, setState] = useState<'form' | 'sending' | 'sent'>('form');
  const { firstWeekday, days: monthDays, holidays, month } = leaveCalendar;
  const dow = (d: number) => (firstWeekday + d - 1) % 7;
  const off = (d: number) => dow(d) >= 5 || holidays.includes(d);
  const end = b ?? a;
  let days = 0;
  for (let d = a; d <= end; d++) if (!off(d)) days++;
  const name = (d: number) => `${DOW[dow(d)]} ${d} Jan`;
  const summary = b && b !== a ? `${name(a)} – ${name(b)}` : name(a);
  const balance = kind === 'annual' ? leaveBalances.annual.days : kind === 'personal' ? leaveBalances.personal.days : null;
  const pick = (d: number) => {
    Haptics.selectionAsync();
    if (b !== null || d < a) { setA(d); setB(null); } else setB(d);
  };
  const send = () => {
    setState('sending');
    setTimeout(() => { request(kind, name(a), name(end), days); setState('sent'); }, 1200);
  };

  if (state === 'sent') {
    return (
      <Screen>
        <Confirmation title="Request sent" text={`${summary} · ${days} working ${days === 1 ? 'day' : 'days'}. Your manager approves it in the NRL dashboard. You’ll get a notification.`}>
          <Button onPress={() => router.back()}>Back to leave</Button>
        </Confirmation>
      </Screen>
    );
  }

  const cells: (number | null)[] = [...Array(firstWeekday).fill(null), ...Array.from({ length: monthDays }, (_, i) => i + 1)];
  return (
    <Screen title="New leave request">
      <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', gap: 6 }}>
        {TYPES.map((t) => {
          const on = t.id === kind;
          return (
            <Pressable key={t.id} accessibilityRole="radio" accessibilityState={{ checked: on }} onPress={() => { Haptics.selectionAsync(); setKind(t.id); }}
              style={{ flex: 1, height: 44, borderRadius: 22, backgroundColor: on ? c.ink : c.lens, alignItems: 'center', justifyContent: 'center' }}>
              <Text variant="label" color={on ? c.bg : c.ink} style={{ fontSize: 14 }}>{t.label}</Text>
            </Pressable>
          );
        })}
      </View>
      <Card style={{ paddingHorizontal: 12, paddingVertical: 14 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 6, paddingBottom: 10 }}>
          <Text variant="label" style={{ fontSize: 16 }}>{month}</Text>
          <Text variant="caption" color={c.inkSubtle} style={{ fontSize: 12 }}>{b ? 'Tap a day to start again' : 'Now tap the last day'}</Text>
        </View>
        <View style={{ flexDirection: 'row' }}>
          {'MTWTFSS'.split('').map((l, i) => <Text key={i} variant="caption" color={c.inkSubtle} style={{ flex: 1, textAlign: 'center', fontFamily: fonts.semibold, fontSize: 12 }}>{l}</Text>)}
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', rowGap: 4, marginTop: 4 }}>
          {cells.map((d, i) => {
            if (d === null) return <View key={`e${i}`} style={{ width: `${100 / 7}%`, height: 38 }} />;
            const inR = d >= a && d <= end;
            const edge = d === a || d === end;
            return (
              <Pressable key={d} onPress={() => pick(d)} accessibilityRole="button" accessibilityLabel={`${d} January${holidays.includes(d) ? ', public holiday' : ''}`}
                style={{ width: `${100 / 7}%`, height: 38, alignItems: 'center', justifyContent: 'center' }}>
                <View style={{ width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', backgroundColor: edge ? c.accent : inR ? c.accentSoft : 'transparent' }}>
                  <Text style={{ fontFamily: fonts.display, fontSize: 16 }} color={edge ? c.onAccent : off(d) ? c.inkSubtle : c.ink}>{d}</Text>
                  {holidays.includes(d) ? <View style={{ position: 'absolute', bottom: 3, width: 4, height: 4, borderRadius: 2, backgroundColor: c.warning }} /> : null}
                </View>
              </Pressable>
            );
          })}
        </View>
      </Card>
      <Card style={{ gap: 4 }}>
        <Text variant="label" style={{ fontSize: 17 }}>{summary}</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text variant="label" color={c.accent} style={{ fontSize: 14 }}>{days} working {days === 1 ? 'day' : 'days'}</Text>
          <Text variant="body" color={balance !== null && balance - days < 0 ? c.warning : c.inkMuted} style={{ fontSize: 14 }}>
            {balance === null ? 'Unpaid · no balance used' : `${balance - days} days left after this`}
          </Text>
        </View>
        <Text variant="caption" color={c.inkSubtle} style={{ fontSize: 12 }}>Weekends and Australia Day aren’t counted.</Text>
      </Card>
      <Button onPress={send} loading={state === 'sending'} style={{ marginTop: space[1] }}>{state === 'sending' ? 'Sending…' : 'Send to your manager'}</Button>
    </Screen>
  );
}
