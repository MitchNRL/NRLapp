import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedProps, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import { cardShadow, fonts, radius, space, useTheme } from '@/theme';
import type { Stop, StopState } from '@/store/app';
import { Icon } from './Icon';
import { Card, StatusBadge, Text } from './ui';

/* ---------- Slanted progress segments (the 14° lean) ---------- */
export function JobProgress({ done, total, eta }: { done: number; total: number; eta?: string }) {
  const { c } = useTheme();
  return (
    <View accessibilityRole="progressbar" accessibilityValue={{ now: done, min: 0, max: total }} style={{ gap: space[2] }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Text variant="label" style={{ fontSize: 16 }}>{done} of {total} stops</Text>
        {eta ? <Text variant="body" color={c.inkMuted}>{eta}</Text> : null}
      </View>
      <View style={{ flexDirection: 'row', gap: 4 }}>
        {Array.from({ length: total }, (_, i) => (
          <View key={i} style={{ flex: 1, height: 8, borderRadius: 2, transform: [{ skewX: '-14deg' }], backgroundColor: i < done ? c.accent : c.surface3 }} />
        ))}
      </View>
    </View>
  );
}

/* ---------- Live shift timer ---------- */
export function useElapsed(since?: Date) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  if (!since) return '00:00:00';
  const s = Math.max(0, Math.floor((now - since.getTime()) / 1000));
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, '0')).join(':');
}

/* ---------- Hero card on Home (the slanted stripes are the brand motif) ---------- */
export function HeroCard({ live, children }: { live?: boolean; children: ReactNode }) {
  const { c, name } = useTheme();
  return (
    <View style={[{ backgroundColor: c.surface1, borderRadius: radius.xl, borderWidth: live ? 1.5 : 1, borderColor: live ? c.accent : c.line, padding: space[5], gap: space[4], overflow: 'hidden' }, cardShadow(name)]}>
      <View pointerEvents="none" style={{ position: 'absolute', right: -10, top: -20, flexDirection: 'row', gap: 10, opacity: name === 'dark' ? 0.35 : 0.18 }}>
        {[0, 1, 2, 3].map((i) => <View key={i} style={{ width: 8, height: 130, backgroundColor: c.brandNavy, transform: [{ skewX: '-14deg' }] }} />)}
      </View>
      {children}
    </View>
  );
}

/* ---------- Stop card ---------- */
export function StopCard({ stop, state, children }: { stop: Stop; state: StopState; children?: ReactNode }) {
  const { c, name } = useTheme();
  const current = state === 'current';
  const seq = (
    <View style={{ width: 34, height: 30, borderRadius: 6, transform: [{ skewX: '-14deg' }], alignItems: 'center', justifyContent: 'center', backgroundColor: state === 'done' ? c.successSoft : current ? c.accent : c.surface2 }}>
      <View style={{ transform: [{ skewX: '14deg' }] }}>
        {state === 'done' ? <Icon name="check" size={18} strokeWidth={2.5} color={c.success} /> : <Text variant="label" color={current ? c.onAccent : c.ink}>{stop.seq}</Text>}
      </View>
    </View>
  );
  if (state === 'done') {
    return (
      <Card style={{ flexDirection: 'row', gap: space[3], opacity: 0.85 }}>
        {seq}
        <View style={{ flex: 1, gap: 4 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: space[2] }}>
            <Text variant="title" color={c.inkMuted} style={{ flexShrink: 1 }}>{stop.customer}</Text>
            <StatusBadge tone="success" dot={false}>Done</StatusBadge>
          </View>
          <Text variant="caption" color={c.inkMuted}>Arrived {stop.arrivedAt ?? '–'} · {stop.crates} crates · {stop.pallets} pallets</Text>
        </View>
      </Card>
    );
  }
  if (!current) {
    return (
      <Card style={{ flexDirection: 'row', alignItems: 'center', gap: space[3], paddingVertical: space[3] }}>
        {seq}
        <View style={{ flex: 1 }}>
          <Text variant="label" style={{ fontSize: 16 }}>{stop.customer}</Text>
          <Text variant="caption" color={c.inkMuted}>{stop.address}</Text>
        </View>
        <Text variant="body" color={c.inkMuted} style={{ fontVariant: ['tabular-nums'] }}>{stop.window}</Text>
      </Card>
    );
  }
  return (
    <View style={[{ backgroundColor: c.accentSoft, borderRadius: radius.lg, borderWidth: 1.5, borderColor: c.accent, padding: space[4], gap: space[3] }, cardShadow(name)]}>
      <View style={{ flexDirection: 'row', gap: space[3] }}>
        {seq}
        <View style={{ flex: 1, gap: 2 }}>
          <Text variant="overline" color={c.accent}>{stop.arrivedAt ? 'At stop' : 'Next stop'}</Text>
          <Text variant="title">{stop.customer}</Text>
          <Text variant="body" color={c.inkMuted}>{stop.address}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space[3], marginTop: 4 }}>
            {stop.arrivedAt ? <Meta icon="check" text={`Arrived ${stop.arrivedAt}`} /> : <Meta icon="clock" text={stop.window} />}
            {stop.note ? <Meta icon="file" text={stop.note} /> : null}
          </View>
        </View>
      </View>
      {children}
    </View>
  );
}

function Meta({ icon, text }: { icon: 'clock' | 'file' | 'check'; text: string }) {
  const { c } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <Icon name={icon} size={15} color={c.inkMuted} />
      <Text variant="caption" color={c.inkMuted} style={{ fontSize: 14 }}>{text}</Text>
    </View>
  );
}

/* ---------- Progress ring ---------- */
export function ProgressRing({ value, max, label, center, caption, diameter = 112 }: { value: number; max: number; label: string; center: string; caption?: string; diameter?: number }) {
  const { c } = useTheme();
  const stroke = 10;
  const r = (diameter - stroke) / 2;
  const circ = 2 * Math.PI * r;
  return (
    <View accessibilityRole="progressbar" accessibilityLabel={label} style={{ width: diameter, height: diameter, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={diameter} height={diameter} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={diameter / 2} cy={diameter / 2} r={r} stroke={c.surface3} strokeWidth={stroke} fill="none" />
        <Circle cx={diameter / 2} cy={diameter / 2} r={r} stroke={c.success} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={`${circ} ${circ}`} strokeDashoffset={circ * (1 - value / max)} />
      </Svg>
      <Text variant="displayMd">{center}</Text>
      {caption ? <Text variant="caption" color={c.inkMuted}>{caption}</Text> : null}
    </View>
  );
}

/* ---------- Step checklist (clocking off) ---------- */
export function StepChecklist({ steps, current }: { steps: { label: string; detail?: string }[]; current: number }) {
  const { c } = useTheme();
  return (
    <View accessibilityLabel="Clocking off progress" style={{ gap: 0 }}>
      {steps.map((s, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <View key={s.label} style={{ flexDirection: 'row', gap: space[3], minHeight: 64 }}>
            <View style={{ alignItems: 'center' }}>
              <View style={{ width: 28, height: 28, borderRadius: 14, borderWidth: 2, borderColor: done ? c.success : active ? c.accent : c.lineStrong, backgroundColor: done ? c.success : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
                {done ? <Icon name="check" size={16} strokeWidth={3} color={c.bg} /> : active ? <Spinner /> : null}
              </View>
              {i < steps.length - 1 ? <View style={{ flex: 1, width: 2, backgroundColor: done ? c.success : c.line }} /> : null}
            </View>
            <View style={{ flex: 1, paddingBottom: space[3] }}>
              <Text variant="label" color={done || active ? c.ink : c.inkMuted} style={{ fontSize: 16 }}>{s.label}</Text>
              {s.detail ? <Text variant="caption" color={c.inkMuted}>{s.detail}</Text> : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}

function Spinner() {
  const { c } = useTheme();
  const rot = useSharedValue(0);
  useEffect(() => { rot.value = withRepeat(withTiming(360, { duration: 900, easing: Easing.linear }), -1); }, [rot]);
  const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${rot.value}deg` }] }));
  return <Animated.View style={[{ width: 16, height: 16, borderRadius: 8, borderWidth: 2, borderColor: c.accent, borderTopColor: 'transparent' }, style]} />;
}

/* ---------- Confirmation panel ---------- */
export function Confirmation({ title, text, children }: { title: string; text: string; children?: ReactNode }) {
  const { c } = useTheme();
  return (
    <Card style={{ alignItems: 'center', gap: space[3], padding: space[5], borderRadius: radius.xl }}>
      <View style={{ width: 76, height: 76, borderRadius: 38, borderWidth: 3, borderColor: c.success, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name="check" size={40} strokeWidth={2.5} color={c.success} />
      </View>
      <Text variant="displayMd" accessibilityRole="header" style={{ textAlign: 'center' }}>{title}</Text>
      <Text variant="bodyLg" color={c.inkMuted} style={{ textAlign: 'center' }}>{text}</Text>
      {children ? <View style={{ alignSelf: 'stretch', gap: space[3] }}>{children}</View> : null}
    </Card>
  );
}

/* ---------- SOS hold ring: 2 seconds, then the category screen ---------- */
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
export function SosHold({ onTrigger }: { onTrigger: () => void }) {
  const { c } = useTheme();
  const D = 220, stroke = 10, r = (D - stroke) / 2, circ = 2 * Math.PI * r;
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
    <Pressable onPressIn={start} onPressOut={stop} accessibilityRole="button" accessibilityLabel="Press and hold for 2 seconds to start an SOS"
      accessibilityActions={[{ name: 'activate' }]} onAccessibilityAction={onTrigger}
      style={{ width: D, height: D, alignItems: 'center', justifyContent: 'center', alignSelf: 'center' }}>
      <Svg width={D} height={D} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={D / 2} cy={D / 2} r={r} stroke={c.dangerSoft} strokeWidth={stroke} fill="none" />
        <AnimatedCircle cx={D / 2} cy={D / 2} r={r} stroke={c.danger} strokeWidth={stroke} fill="none" strokeLinecap="round" strokeDasharray={`${circ} ${circ}`} animatedProps={ring} />
      </Svg>
      <View style={{ width: D - 36, height: D - 36, borderRadius: D, backgroundColor: c.dangerFill, alignItems: 'center', justifyContent: 'center' }}>
        <Text variant="displayLg" color={c.onDanger} style={{ fontFamily: fonts.display, letterSpacing: 2 }}>SOS</Text>
        <Text variant="caption" color={c.onDanger} style={{ fontFamily: fonts.semibold }}>{holding ? 'Keep holding…' : 'Hold for 2 seconds'}</Text>
      </View>
    </Pressable>
  );
}
