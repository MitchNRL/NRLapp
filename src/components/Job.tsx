import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import Animated, { cancelAnimation, Easing, useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { fonts, space, useTheme } from '@/theme';
import { Icon } from './Icon';
import { Card, Text } from './ui';

/* ---------- Live shift timer ---------- */
export function useElapsed(since?: Date) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  if (!since) return '00:00:00';
  const s = Math.max(0, Math.floor((now - since.getTime()) / 1000));
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, '0')).join(':');
}
/** "9h 13m" from a start time. */
export function hoursMinutes(since?: Date, until = new Date()) {
  if (!since) return '0h 00m';
  const m = Math.max(0, Math.floor((until.getTime() - since.getTime()) / 60000));
  return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`;
}

/* ---------- Run progress: one slanted segment per stop (the logo's 14° lean) ---------- */
export function Segments({ done, total }: { done: number; total: number }) {
  return (
    <View accessibilityRole="progressbar" accessibilityLabel={`${done} of ${total} stops done`} style={{ flexDirection: 'row', gap: 4 }}>
      {Array.from({ length: total }, (_, i) => (
        <View key={i} style={{ flex: 1, height: 4, borderRadius: 2, transform: [{ skewX: '-14deg' }], backgroundColor: i < done ? '#FFFFFF' : i === done ? 'rgba(255,255,255,0.62)' : 'rgba(255,255,255,0.22)' }} />
      ))}
    </View>
  );
}

/* ---------- Step checklist (clocking off) ---------- */
export function StepChecklist({ steps, current }: { steps: { label: string; detail?: string }[]; current: number }) {
  const { c } = useTheme();
  return (
    <Card style={{ paddingVertical: space[2] }}>
      {steps.map((s, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <View key={s.label} style={{ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 52 }}>
            <View style={{ width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: done ? c.success : active ? c.accent : c.line, backgroundColor: done ? c.success : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
              {done ? <Icon name="check" size={15} strokeWidth={3} color="#04150D" /> : null}
            </View>
            <View style={{ flex: 1 }}>
              <Text variant="label" color={done || active ? c.ink : c.inkSubtle} style={{ fontSize: 16 }}>{s.label}</Text>
              {s.detail ? <Text variant="caption" color={c.inkMuted}>{s.detail}</Text> : null}
            </View>
          </View>
        );
      })}
    </Card>
  );
}

/* ---------- Success confirmation (request sent, report sent) ---------- */
export function Confirmation({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  const { c } = useTheme();
  return (
    <View style={{ gap: space[2], paddingTop: space[6] }} accessibilityLiveRegion="polite">
      <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: c.success, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="check" size={36} strokeWidth={2.6} color="#04150D" />
      </View>
      <Text variant="heading" accessibilityRole="header" style={{ marginTop: space[4] }}>{title}</Text>
      <Text variant="bodyLg" color={c.inkMuted}>{text}</Text>
      {children ? <View style={{ gap: space[3], marginTop: space[4] }}>{children}</View> : null}
    </View>
  );
}

/* ---------- SOS hold: a white ring fills round the red button over 2 seconds ---------- */
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
export function SosHold({ onTrigger }: { onTrigger: () => void }) {
  const D = 228, stroke = 8, r = 96, circ = 2 * Math.PI * r;
  const p = useSharedValue(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [holding, setHolding] = useState(false);
  const ring = useAnimatedProps(() => ({ strokeDashoffset: circ * (1 - p.value) }));
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const start = () => {
    setHolding(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    p.value = withTiming(1, { duration: 2000, easing: Easing.linear });
    timer.current = setTimeout(() => { Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning); setHolding(false); p.value = 0; onTrigger(); }, 2000);
  };
  const stop = () => {
    if (timer.current) clearTimeout(timer.current);
    setHolding(false);
    cancelAnimation(p);
    p.value = withTiming(0, { duration: 200 });
  };
  return (
    <Pressable onPressIn={start} onPressOut={stop} accessibilityRole="button" accessibilityLabel="Press and hold for 2 seconds to start an SOS alert"
      accessibilityActions={[{ name: 'activate' }]} onAccessibilityAction={onTrigger}
      style={{ width: D, height: D, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', transform: [{ scale: holding ? 0.96 : 1 }] }}>
      <Svg width={D} height={D} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={D / 2} cy={D / 2} r={r} stroke="rgba(255,255,255,0.1)" strokeWidth={stroke} fill="none" />
        <AnimatedCircle cx={D / 2} cy={D / 2} r={r} stroke="#FFFFFF" strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={`${circ} ${circ}`} animatedProps={ring} />
      </Svg>
      <View style={{ width: D - 44, height: D - 44, borderRadius: D, backgroundColor: '#E5333B', alignItems: 'center', justifyContent: 'center',
        shadowColor: '#E5333B', shadowOpacity: 0.45, shadowRadius: 30, shadowOffset: { width: 0, height: 20 }, elevation: 10 }}>
        <Text color="#FFFFFF" style={{ fontFamily: fonts.display, fontSize: 44, lineHeight: 46, letterSpacing: 2.5 }}>SOS</Text>
        <Text variant="label" color="#FFFFFF" style={{ fontSize: 14, opacity: 0.9, marginTop: 4 }}>{holding ? 'Keep holding' : 'Hold for 2 seconds'}</Text>
      </View>
    </Pressable>
  );
}
