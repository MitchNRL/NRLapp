import { type ReactNode } from 'react';
import { Pressable, ScrollView, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { radius, size, space, useTheme } from '@/theme';
import { Icon } from './Icon';
import { Text } from './ui';

/** Space kept clear at the foot of tab screens for the floating bottom nav. */
export const NAV_CLEARANCE = size.navHeight + 60;

/** Every screen: safe area at the top, padded scrolling content. */
export function Screen({ header, children, tabs, scroll = true, footer, contentStyle }: {
  header?: ReactNode; children: ReactNode; tabs?: boolean; scroll?: boolean; footer?: ReactNode; contentStyle?: StyleProp<ViewStyle>;
}) {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const bottom = tabs ? NAV_CLEARANCE + insets.bottom : space[8] + insets.bottom;
  const body = [{ paddingHorizontal: space[4], paddingTop: space[2], gap: space[4], paddingBottom: footer ? space[4] : bottom }, contentStyle];
  return (
    <View style={{ flex: 1, backgroundColor: c.bg, paddingTop: insets.top }}>
      {header}
      {scroll ? (
        <ScrollView contentContainerStyle={[body, { flexGrow: 1 }]} keyboardShouldPersistTaps="handled">{children}</ScrollView>
      ) : (
        <View style={[{ flex: 1 }, body]}>{children}</View>
      )}
      {footer ? <View style={{ paddingHorizontal: space[4], paddingBottom: bottom, paddingTop: space[2], gap: space[3] }}>{footer}</View> : null}
    </View>
  );
}

function IconButton({ icon, label, onPress, dot }: { icon: 'bell' | 'chevronLeft' | 'x'; label: string; onPress: () => void; dot?: boolean }) {
  const { c } = useTheme();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} hitSlop={4}
      style={({ pressed }) => ({ width: size.hitMin, height: size.hitMin, borderRadius: size.hitMin / 2, backgroundColor: pressed ? c.surface3 : c.surface2, alignItems: 'center', justifyContent: 'center' })}>
      <Icon name={icon} size={22} />
      {dot ? <View style={{ position: 'absolute', top: 11, right: 12, width: 9, height: 9, borderRadius: 5, backgroundColor: c.accent, borderWidth: 2, borderColor: c.surface2 }} /> : null}
    </Pressable>
  );
}

/** The SOS pill in every header. Opens the hold-to-send screen; nothing is sent from here. */
export function SosPill() {
  const { c } = useTheme();
  return (
    <Pressable onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy); router.push('/sos'); }}
      accessibilityRole="button" accessibilityLabel="SOS. Opens emergency alert"
      style={({ pressed }) => ({ height: size.hitMin, paddingHorizontal: space[4], borderRadius: radius.pill, borderWidth: 1.5, borderColor: c.danger, backgroundColor: pressed ? c.dangerFill : c.dangerSoft, flexDirection: 'row', alignItems: 'center', gap: 6 })}>
      <Icon name="shield" size={18} color={c.danger} strokeWidth={2} />
      <Text variant="label" color={c.danger} style={{ letterSpacing: 1 }}>SOS</Text>
    </Pressable>
  );
}

/** Tab screen header: date or context line, title, bell and SOS. */
export function AppHeader({ subtitle, title }: { subtitle: string; title: string }) {
  const { c } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[3], paddingHorizontal: space[4], paddingVertical: space[3] }}>
      <View style={{ flex: 1 }}>
        <Text variant="caption" color={c.inkMuted}>{subtitle}</Text>
        <Text variant="displayMd" accessibilityRole="header" numberOfLines={1}>{title}</Text>
      </View>
      <IconButton icon="bell" label="Notifications, 2 new" dot onPress={() => router.push('/notifications')} />
      <SosPill />
    </View>
  );
}

/** Pushed screen header: back (or close), context line, title, and SOS unless it's an SOS screen. */
export function BackHeader({ subtitle, title, close, danger, sos = true, onBack }: {
  subtitle?: string; title: string; close?: boolean; danger?: boolean; sos?: boolean; onBack?: () => void;
}) {
  const { c } = useTheme();
  const back = onBack ?? (() => (router.canGoBack() ? router.back() : router.replace('/')));
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[3], paddingHorizontal: space[4], paddingVertical: space[3] }}>
      <IconButton icon={close ? 'x' : 'chevronLeft'} label={close ? 'Close' : 'Back'} onPress={back} />
      <View style={{ flex: 1 }}>
        {subtitle ? <Text variant="caption" color={c.inkMuted} numberOfLines={1}>{subtitle}</Text> : null}
        <Text variant="displayMd" accessibilityRole="header" color={danger ? c.danger : c.ink} numberOfLines={1}>{title}</Text>
      </View>
      {sos ? <SosPill /> : null}
    </View>
  );
}
