import { useEffect, useState, type ComponentProps } from 'react';
import { Tabs } from 'expo-router';
import { Pressable, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { fonts, radius, size, space, useTheme, accentShadow } from '@/theme';
import { useApp } from '@/store/app';
import { Icon, type IconName } from './Icon';
import { Text } from './ui';

const TABS: { route: string; label: string; icon: IconName }[] = [
  { route: 'index', label: 'Home', icon: 'home' },
  { route: 'roster', label: 'Roster', icon: 'calendar' },
  { route: 'job', label: 'Job', icon: 'truck' },
  { route: 'leave', label: 'Leave', icon: 'plane' },
  { route: 'more', label: 'More', icon: 'grid' },
];

/** Expo Router's tab bar props, taken from the Tabs component itself. */
type TabBarProps = Parameters<NonNullable<ComponentProps<typeof Tabs>['tabBar']>>[0];

/**
 * Floating bottom nav with a raised Job button.
 * Motion (the design system's chosen option): a slanted underline slides to the
 * selected tab and its icon lifts 3 px. The Job disc shows a green dot while on shift.
 */
export function BottomNav({ state, emitter, navigateToTab }: TabBarProps) {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const onShift = useApp((s) => s.shift.status === 'on');
  const [width, setWidth] = useState(0);
  const active = TABS.findIndex((t) => t.route === state.routes[state.index]?.name.split('/')[0]);
  const x = useSharedValue(0);
  const slot = width / TABS.length;

  useEffect(() => {
    if (active >= 0 && slot) x.value = withSpring(active * slot, { damping: 16, stiffness: 180, mass: 0.8 });
  }, [active, slot, x]);
  const indicator = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));

  const go = (index: number) => {
    const route = state.routes[index];
    if (!route) return;
    const ev = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
    if (index !== state.index && !ev.defaultPrevented) {
      Haptics.selectionAsync();
      navigateToTab(route.key);
    }
  };

  return (
    <View pointerEvents="box-none" style={{ position: 'absolute', left: space[4], right: space[4], bottom: Math.max(insets.bottom, space[3]) + 4 }}>
      <View accessibilityRole="tablist" onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
        style={{ height: size.navHeight, flexDirection: 'row', borderRadius: radius.xl, backgroundColor: c.surface2, borderWidth: 1, borderColor: c.line,
          shadowColor: '#000', shadowOpacity: 0.35, shadowRadius: 24, shadowOffset: { width: 0, height: 10 }, elevation: 12 }}>
        {slot > 0 && active >= 0 && TABS[active]?.route !== 'job' ? (
          <Animated.View pointerEvents="none" style={[{ position: 'absolute', bottom: 6, width: slot, alignItems: 'center' }, indicator]}>
            <View style={{ width: 22, height: 4, borderRadius: 2, backgroundColor: c.accent, transform: [{ skewX: '-14deg' }] }} />
          </Animated.View>
        ) : null}
        {TABS.map((t) => {
          const index = state.routes.findIndex((r) => r.name.split('/')[0] === t.route);
          const on = index === state.index;
          if (t.route === 'job') return <JobButton key={t.route} on={on} live={onShift} onPress={() => go(index)} />;
          return <Tab key={t.route} tab={t} on={on} onPress={() => go(index)} />;
        })}
      </View>
    </View>
  );
}

function Tab({ tab, on, onPress }: { tab: (typeof TABS)[number]; on: boolean; onPress: () => void }) {
  const { c } = useTheme();
  const lift = useSharedValue(on ? -3 : 0);
  useEffect(() => { lift.value = withTiming(on ? -3 : 0, { duration: 220, easing: Easing.out(Easing.back(2)) }); }, [on, lift]);
  const style = useAnimatedStyle(() => ({ transform: [{ translateY: lift.value }] }));
  return (
    <Pressable onPress={onPress} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={tab.label}
      style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 2, paddingBottom: 6 }}>
      <Animated.View style={style}><Icon name={tab.icon} size={24} strokeWidth={on ? 2 : 1.75} color={on ? c.accent : c.inkMuted} /></Animated.View>
      <Text variant="caption" color={on ? c.accent : c.inkMuted} style={{ fontSize: 12, fontFamily: on ? fonts.semibold : fonts.medium }}>{tab.label}</Text>
    </Pressable>
  );
}

function JobButton({ on, live, onPress }: { on: boolean; live: boolean; onPress: () => void }) {
  const { c } = useTheme();
  return (
    <Pressable onPress={onPress} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={live ? 'Job, in progress' : 'Job'}
      style={{ flex: 1, alignItems: 'center' }}>
      <View style={[{ marginTop: -22, width: 60, height: 56, borderRadius: 20, backgroundColor: c.accent, alignItems: 'center', justifyContent: 'center', transform: [{ skewX: '-8deg' }] }, accentShadow(c)]}>
        <View style={{ transform: [{ skewX: '8deg' }] }}><Icon name="truck" size={26} strokeWidth={2} color={c.onAccent} /></View>
        {live ? <View style={{ position: 'absolute', top: -3, right: -3, width: 12, height: 12, borderRadius: 6, backgroundColor: c.success, borderWidth: 2, borderColor: c.surface2 }} /> : null}
      </View>
      <Text variant="caption" style={{ fontSize: 12, fontFamily: fonts.semibold, marginTop: 4 }}>Job</Text>
    </Pressable>
  );
}
