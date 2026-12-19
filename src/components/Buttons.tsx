import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { cancelAnimation, Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { fonts, primaryShadow, space, useTheme, type Palette } from '@/theme';
import { Icon, type IconName } from './Icon';
import { Text } from './ui';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'md' | 'lg' | 'hero';
const HEIGHT: Record<Size, number> = { md: 48, lg: 52, hero: 56 };

/** On a photo the primary pill is always white, whatever the theme. */
const PHOTO_PRIMARY = { bg: '#FFFFFF', fg: '#0A0D12', border: 'transparent' };

function look(c: Palette, variant: Variant, photo?: boolean) {
  if (photo && variant === 'primary') return PHOTO_PRIMARY;
  switch (variant) {
    case 'primary': return { bg: c.primaryFill, fg: c.onPrimary, border: 'transparent' };
    case 'danger': return { bg: c.dangerFill, fg: c.onDanger, border: 'transparent' };
    case 'secondary': return photo ? { bg: 'rgba(255,255,255,0.16)', fg: '#FFFFFF', border: 'transparent' } : { bg: c.buttonFill, fg: c.ink, border: c.buttonLine };
    case 'ghost': return { bg: 'transparent', fg: c.accent, border: 'transparent' };
  }
}

/** A pill button. One primary per screen. */
export function Button({ children, onPress, variant = 'primary', size: sz = 'hero', icon, iconRight, loading, disabled, style, accessibilityLabel, onPhoto }: {
  children: string; onPress?: () => void; variant?: Variant; size?: Size; icon?: IconName; iconRight?: IconName;
  loading?: boolean; disabled?: boolean; style?: StyleProp<ViewStyle>; accessibilityLabel?: string; onPhoto?: boolean;
}) {
  const { c } = useTheme();
  const l = look(c, variant, onPhoto);
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={accessibilityLabel} accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading} onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); onPress?.(); }}
      style={({ pressed }) => [{
        height: HEIGHT[sz], borderRadius: HEIGHT[sz] / 2, backgroundColor: l.bg, borderWidth: 1, borderColor: l.border,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space[2], paddingHorizontal: sz === 'md' ? space[4] : space[5],
        opacity: disabled ? 0.45 : pressed ? 0.88 : 1, transform: [{ scale: pressed ? 0.98 : 1 }],
      }, variant === 'primary' ? primaryShadow : null, style]}>
      {loading ? <ActivityIndicator color={l.fg} /> : icon ? <Icon name={icon} size={20} strokeWidth={2.2} color={l.fg} /> : null}
      <Text variant="label" color={l.fg} style={{ fontSize: sz === 'md' ? 15 : 17, fontFamily: fonts.semibold }}>{children}</Text>
      {iconRight && !loading ? <Icon name={iconRight} size={20} color={l.fg} /> : null}
    </Pressable>
  );
}

/** Round icon-only button beside a primary pill (the run list, call the site). */
export function RoundButton({ icon, label, onPress, onPhoto }: { icon: IconName; label: string; onPress?: () => void; onPhoto?: boolean }) {
  const { c } = useTheme();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label}
      style={({ pressed }) => ({ width: 54, height: 54, borderRadius: 27, backgroundColor: onPhoto ? 'rgba(255,255,255,0.16)' : c.lens, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.7 : 1 })}>
      <Icon name={icon} size={20} color={onPhoto ? '#FFFFFF' : c.ink} />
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

/**
 * Press and hold to confirm an action that writes a timestamped record: clock on, clock off.
 * A pill like the primary button; hold-fill grows under the finger.
 */
export function HoldToConfirm({ label, doneLabel, icon, onConfirm, duration = 1200, tone = 'primary', onPhoto, style }: {
  label: string; doneLabel: string; icon?: IconName; onConfirm: () => void; duration?: number; tone?: 'primary' | 'danger'; onPhoto?: boolean; style?: StyleProp<ViewStyle>;
}) {
  const { c } = useTheme();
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

  const danger = tone === 'danger';
  const base = danger ? c.dangerFill : onPhoto ? '#FFFFFF' : c.primaryFill;
  const fg = danger ? c.onDanger : onPhoto ? '#0A0D12' : c.onPrimary;
  const fill = danger ? '#971B21' : onPhoto ? '#C9D3DE' : c.holdFill;
  const text = done ? doneLabel : holding ? 'Keep holding…' : label;
  return (
    <Pressable onPressIn={start} onPressOut={stop} accessibilityRole="button"
      accessibilityLabel={done ? doneLabel : `Press and hold to ${label.replace(/^Hold to /i, '').toLowerCase()}`}
      accessibilityActions={[{ name: 'activate' }]} onAccessibilityAction={() => { if (!done) { setDone(true); onConfirm(); } }}
      style={[{ height: 56, borderRadius: 28, overflow: 'hidden', backgroundColor: done ? c.success : base, justifyContent: 'center' }, !danger ? primaryShadow : null, style]}>
      {!done ? <Animated.View style={[{ position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: fill }, fillStyle]} /> : null}
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space[2] }}>
        <Icon name={done ? 'check' : icon ?? 'clock'} size={20} strokeWidth={2.2} color={done ? '#04150D' : fg} />
        <Text variant="label" color={done ? '#04150D' : fg} style={{ fontSize: 17, lineHeight: 22 }}>{text}</Text>
      </View>
    </Pressable>
  );
}
