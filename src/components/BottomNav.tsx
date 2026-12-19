import { type ComponentProps } from 'react';
import { Tabs } from 'expo-router';
import { Pressable, View } from 'react-native';
import { BlurView } from 'expo-blur';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { fonts, raisedShadow, space, useTheme } from '@/theme';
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
 * Floating glass tab bar. All five tabs are equal; the current one sits in a soft lens.
 * A green dot on Job while a shift is running. No outline in Dark.
 */
export function BottomNav({ state, emitter, navigateToTab }: TabBarProps) {
  const { c, name } = useTheme();
  const insets = useSafeAreaInsets();
  const onShift = useApp((s) => s.shift.status === 'on');
  const active = state.routes[state.index]?.name.split('/')[0];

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
    <View pointerEvents="box-none" style={{ position: 'absolute', left: space[4], right: space[4], bottom: Math.max(insets.bottom, space[3]) + 6 }}>
      <View style={[{ height: 64, borderRadius: 32, overflow: 'hidden', borderWidth: 1, borderColor: c.glassLine }, raisedShadow]}>
        <BlurView intensity={60} tint={name === 'dark' ? 'dark' : 'light'} style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }} />
        <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: c.glass }} />
        <View accessibilityRole="tablist" style={{ flex: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 6 }}>
          {TABS.map((t) => {
            const index = state.routes.findIndex((r) => r.name.split('/')[0] === t.route);
            const on = active === t.route;
            const live = t.route === 'job' && onShift;
            return (
              <Pressable key={t.route} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={live ? `${t.label}, in progress` : t.label}
                onPress={() => go(index)}
                style={{ flex: 1, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center', gap: 2, backgroundColor: on ? c.lens : 'transparent' }}>
                <View>
                  <Icon name={t.icon} size={22} strokeWidth={on ? 2 : 1.75} color={on ? c.ink : c.inkMuted} />
                  {live ? <View style={{ position: 'absolute', top: -2, right: -5, width: 8, height: 8, borderRadius: 4, backgroundColor: c.success }} /> : null}
                </View>
                <Text variant="caption" color={on ? c.ink : c.inkMuted} style={{ fontSize: 11, lineHeight: 14, fontFamily: on ? fonts.bold : fonts.semibold }}>{t.label}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    </View>
  );
}
