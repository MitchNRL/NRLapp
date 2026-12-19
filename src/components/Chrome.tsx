import { type ReactNode } from 'react';
import { Image, Pressable, ScrollView, View, useWindowDimensions, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { fonts, onPhoto, radius, space, useTheme } from '@/theme';
import { Icon } from './Icon';
import { CircleButton, Text } from './ui';

/** Space kept clear at the foot of tab screens for the floating tab bar. */
export const NAV_CLEARANCE = 64 + 40;

const PHOTOS = {
  sunrise: require('../../assets/images/hero-sunrise.jpg'),
  bluehour: require('../../assets/images/hero-bluehour.jpg'),
};
export type PhotoName = keyof typeof PHOTOS;

/* ---------- SOS pill and bell, in every header ---------- */
export function SosPill() {
  const { c } = useTheme();
  return (
    <Pressable onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy); router.push('/sos'); }}
      accessibilityRole="button" accessibilityLabel="SOS. Opens emergency alert"
      style={({ pressed }) => ({ height: 44, paddingHorizontal: 16, borderRadius: radius.pill, backgroundColor: c.dangerFill, opacity: pressed ? 0.85 : 1, flexDirection: 'row', alignItems: 'center', gap: 6 })}>
      <Icon name="shield" size={16} color="#FFFFFF" strokeWidth={2.2} />
      <Text variant="label" color="#FFFFFF" style={{ fontSize: 13, fontFamily: fonts.bold, letterSpacing: 1.3 }}>SOS</Text>
    </Pressable>
  );
}

function Bell({ glass }: { glass?: boolean }) {
  const { c } = useTheme();
  return (
    <Pressable onPress={() => router.push('/notifications')} accessibilityRole="button" accessibilityLabel="Notifications, 2 new" hitSlop={4}
      style={({ pressed }) => ({ width: 44, height: 44, borderRadius: 22, backgroundColor: glass ? onPhoto.glass : c.lens, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.7 : 1 })}>
      <Icon name="bell" size={20} color={glass ? '#FFFFFF' : c.ink} />
      <View style={{ position: 'absolute', top: 11, right: 12, width: 7, height: 7, borderRadius: 4, backgroundColor: '#3BB4F2' }} />
    </Pressable>
  );
}

/** The row at the top of a photo header: title and context, bell, SOS. Pass `back` for pushed screens. */
export function PhotoTopBar({ title, subtitle, back, bell = true }: { title: string; subtitle?: string; back?: boolean; bell?: boolean }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: space[5], paddingTop: space[2] }}>
      {back ? <CircleButton glass icon="chevronLeft" label="Back" onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} /> : null}
      <View style={{ flex: 1 }}>
        <Text variant="label" color={onPhoto.ink} style={{ fontSize: 17, lineHeight: 22 }} numberOfLines={1}>{title}</Text>
        {subtitle ? <Text variant="caption" color={onPhoto.over} numberOfLines={1}>{subtitle}</Text> : null}
      </View>
      {bell && !back ? <Bell glass /> : null}
      <SosPill />
    </View>
  );
}

/**
 * A real NRL truck photo across the top of a screen, fading into the page. The fade reaches solid
 * photo-fade before the bottom edge, so no seam shows. In Daylight it sits as a dark card.
 */
export function PhotoHeader({ photo, height, imageTop = 0, top, children }: { photo: PhotoName; height: number; imageTop?: number; top?: ReactNode; children?: ReactNode }) {
  const { c, name } = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const h = height + insets.top;
  // The photos are cropped for a 390 × 560 frame; scale that frame to the screen's width.
  const photoH = Math.round(560 * (width / 390));
  return (
    <View style={{ height: h, overflow: 'hidden', backgroundColor: c.photoFade, borderBottomLeftRadius: name === 'daylight' ? radius.xl : 0, borderBottomRightRadius: name === 'daylight' ? radius.xl : 0 }}>
      <Image source={PHOTOS[photo]} resizeMode="cover" accessibilityIgnoresInvertColors
        style={{ position: 'absolute', left: 0, top: Math.round(imageTop * (width / 390)) + insets.top, width, height: photoH }} />
      <Svg style={{ position: 'absolute', left: 0, top: 0 }} width="100%" height={h + 4} preserveAspectRatio="none" pointerEvents="none">
        <Defs>
          <LinearGradient id="top" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#020A1A" stopOpacity={0.55} /><Stop offset="1" stopColor="#020A1A" stopOpacity={0} />
          </LinearGradient>
          <LinearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0.45" stopColor="#05070B" stopOpacity={0} /><Stop offset="0.68" stopColor="#05070B" stopOpacity={0.7} />
            <Stop offset="0.86" stopColor="#05070B" stopOpacity={0.97} /><Stop offset="0.95" stopColor="#05070B" stopOpacity={1} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height={150 + insets.top} fill="url(#top)" />
        <Rect x="0" y="0" width="100%" height={h + 4} fill="url(#fade)" />
      </Svg>
      <View style={{ position: 'absolute', left: 0, right: 0, top: insets.top }}>{top}</View>
      <View style={{ position: 'absolute', left: space[5], right: space[5], bottom: space[5] }}>{children}</View>
    </View>
  );
}

/** Uppercase line on a photo, with an optional green live dot. */
export function PhotoOverline({ children, live, tone }: { children: ReactNode; live?: boolean; tone?: 'ok' }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      {live ? <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: onPhoto.live }} /> : null}
      <Text variant="overline" color={tone === 'ok' ? onPhoto.live : onPhoto.over} style={{ fontSize: 13, lineHeight: 18 }}>{children}</Text>
    </View>
  );
}

/** A screen that starts with a photo header and scrolls under the tab bar. */
export function PhotoScreen({ header, children, tabs = true, gap = space[3] }: { header: ReactNode; children?: ReactNode; tabs?: boolean; gap?: number }) {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.bg }} contentContainerStyle={{ paddingBottom: (tabs ? NAV_CLEARANCE : space[8]) + insets.bottom }}>
      {header}
      <View style={{ paddingHorizontal: space[4], paddingTop: space[4], gap }}>{children}</View>
    </ScrollView>
  );
}

/** A plain screen: back button and SOS, then a big title. */
export function Screen({ title, subtitle, back = true, sos = true, children, tabs = true, footer, scroll = true, contentStyle, onBack }: {
  title?: string; subtitle?: string; back?: boolean; sos?: boolean; children: ReactNode; tabs?: boolean; footer?: ReactNode; scroll?: boolean;
  contentStyle?: StyleProp<ViewStyle>; onBack?: () => void;
}) {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  const bottom = tabs ? NAV_CLEARANCE + insets.bottom : space[8] + insets.bottom;
  const goBack = onBack ?? (() => (router.canGoBack() ? router.back() : router.replace('/')));
  const head = (
    <View style={{ paddingHorizontal: space[5], paddingTop: space[2] }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 44 }}>
        {back ? <CircleButton icon="chevronLeft" label="Back" onPress={goBack} /> : <View />}
        {sos ? <SosPill /> : null}
      </View>
      {title ? <Text variant="heading" accessibilityRole="header" style={{ marginTop: 18 }}>{title}</Text> : null}
      {subtitle ? <Text variant="caption" color={c.inkMuted} style={{ marginTop: 2 }}>{subtitle}</Text> : null}
    </View>
  );
  const body = [{ paddingHorizontal: space[4], paddingTop: space[4], gap: space[3], paddingBottom: footer ? space[4] : bottom }, contentStyle];
  return (
    <View style={{ flex: 1, backgroundColor: c.bg, paddingTop: insets.top }}>
      {scroll ? (
        <ScrollView contentContainerStyle={[{ flexGrow: 1 }]} keyboardShouldPersistTaps="handled">{head}<View style={body}>{children}</View></ScrollView>
      ) : (
        <View style={{ flex: 1 }}>{head}<View style={[{ flex: 1 }, body]}>{children}</View></View>
      )}
      {footer ? <View style={{ paddingHorizontal: space[4], paddingBottom: bottom, paddingTop: space[2], gap: space[3] }}>{footer}</View> : null}
    </View>
  );
}
