import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { accentShadow, fonts, radius, size, space, useTheme, type Palette, type ThemeName } from '@/theme';
import { Icon, type IconName } from './Icon';
import { Text } from './ui';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'md' | 'lg' | 'hero';
const HEIGHT: Record<Size, number> = { md: size.hitMin, lg: size.hitPrimary, hero: size.hitHero };

function look(c: Palette, variant: Variant) {
  switch (variant) {
    case 'primary': return { bg: c.accent, fg: c.onAccent, border: c.accent };
    case 'danger': return { bg: c.dangerFill, fg: c.onDanger, border: c.dangerFill };
    case 'secondary': return { bg: c.surface2, fg: c.ink, border: c.lineStrong };
    case 'ghost': return { bg: 'transparent', fg: c.accent, border: 'transparent' };
  }
}

export function Button({ children, onPress, variant = 'primary', size: sz = 'lg', icon, iconRight, loading, disabled, style, accessibilityLabel }: {
  children: string; onPress?: () => void; variant?: Variant; size?: Size; icon?: IconName; iconRight?: IconName;
  loading?: boolean; disabled?: boolean; style?: StyleProp<ViewStyle>; accessibilityLabel?: string;
}) {
  const { c } = useTheme();
  const l = look(c, variant);
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel} accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading} onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); onPress?.(); }}
      style={({ pressed }) => [{
        height: HEIGHT[sz], borderRadius: sz === 'hero' ? radius.lg : radius.md, backgroundColor: l.bg, borderWidth: 1, borderColor: l.border,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space[2], paddingHorizontal: space[5],
        opacity: disabled ? 0.45 : pressed ? 0.85 : 1, transform: [{ scale: pressed ? 0.98 : 1 }],
      }, variant === 'primary' && sz === 'hero' ? accentShadow(c) : null, style]}>
      {loading ? <ActivityIndicator color={l.fg} /> : icon ? <Icon name={icon} size={sz === 'hero' ? 24 : 20} color={l.fg} /> : null}
      <Text variant="label" color={l.fg} style={{ fontSize: sz === 'hero' ? 18 : 16, fontFamily: fonts.semibold }}>{children}</Text>
      {iconRight && !loading ? <Icon name={iconRight} size={20} color={l.fg} /> : null}
    </Pressable>
  );
}

/** Button that shows a sending state, then a success state, while `onPress` runs. */
export function AsyncButton({ children, onPress, icon, loadingLabel = 'Sending…', successLabel = 'Done', size: sz = 'hero' }: {
  children: string; onPress: () => Promise<unknown>; icon?: IconName; loadingLabel?: string; successLabel?: string; size?: Size;
}) {
  const [state, setState] = useState<'idle' | 'loading' | 'success'>('idle');
  const alive = useRef(true);
  useEffect(() => () => { alive.current = false; }, []);
  const go = () => {
    if (state !== 'idle') return;
    setState('loading');
    onPress().then(
      () => { if (alive.current) { setState('success'); Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } },
      () => { if (alive.current) setState('idle'); },
    );
  };
  return (
    <Button size={sz} icon={state === 'success' ? 'check' : icon} loading={state === 'loading'} onPress={go}>
      {state === 'loading' ? loadingLabel : state === 'success' ? successLabel : children}
    </Button>
  );
}

/** The hold fill: the accent mixed 40% toward the ink colour, so it lightens on dark and darkens in daylight. */
const HOLD_FILL: Record<ThemeName, { accent: string; danger: string }> = {
  dark: { accent: '#74C6F2', danger: '#971B21' },
  daylight: { accent: '#024A73', danger: '#88141B' },
};

/**
 * Press and hold to confirm an action that writes a timestamped record: clock on, clock off.
 * Harder to trigger by accident than a tap, and needs no "Are you sure?" dialog.
 */
export function HoldToConfirm({ label, doneLabel, icon, onConfirm, duration = 1200, tone = 'accent' }: {
  label: string; doneLabel: string; icon?: IconName; onConfirm: () => void; duration?: number; tone?: 'accent' | 'danger';
}) {
  const { c, name } = useTheme();
  const [holding, setHolding] = useState(false);
  const [done, setDone] = useState(false);
  const progress = useSharedValue(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fillStyle = useAnimatedStyle(() => ({ width: `${progress.value * 100}%` }));
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const start = () => {
    if (done) return;
    setHolding(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    progress.value = withTiming(1, { duration, easing: Easing.linear });
    timer.current = setTimeout(() => {
      setDone(true);
      setHolding(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      onConfirm();
    }, duration);
  };
  const stop = () => {
    if (done) return;
    if (timer.current) clearTimeout(timer.current);
    setHolding(false);
    cancelAnimation(progress);
    progress.value = withTiming(0, { duration: 200 });
  };

  const base = tone === 'danger' ? c.dangerFill : c.accent;
  const fg = tone === 'danger' ? c.onDanger : c.onAccent;
  const text = done ? doneLabel : holding ? 'Keep holding…' : label;
  return (
    <Pressable onPressIn={start} onPressOut={stop} accessibilityRole="button"
      accessibilityLabel={done ? doneLabel : `Press and hold to ${label.replace(/^Hold to /i, '').toLowerCase()}`}
      accessibilityActions={[{ name: 'activate' }]} onAccessibilityAction={() => { if (!done) { setDone(true); onConfirm(); } }}
      style={[{ height: size.hitHero, borderRadius: radius.lg, overflow: 'hidden', backgroundColor: done ? c.successSoft : base, justifyContent: 'center' }, !done && tone === 'accent' ? accentShadow(c) : null]}>
      {!done ? <Animated.View style={[{ position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: HOLD_FILL[name][tone] }, fillStyle]} /> : null}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space[2] }}>
        <Icon name={done ? 'check' : icon ?? 'clock'} size={24} color={done ? c.success : fg} />
        <Text variant="label" color={done ? c.success : fg} style={{ fontSize: 18, lineHeight: 22 }}>{text}</Text>
      </View>
    </Pressable>
  );
}
