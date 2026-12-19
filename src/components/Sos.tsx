import { type ReactNode } from 'react';
import { Linking, Pressable, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { fonts, space } from '@/theme';
import { Icon } from './Icon';
import { CircleButton, Text } from './ui';

export const SOS_RED = '#E5333B';

/** Full-screen SOS frame: no tab bar, a label in place of a title, the location pill, and a bottom area. */
export function SosFrame({ label, labelColor = SOS_RED, pill, onClose, onBack, children, bottom }: {
  label: string; labelColor?: string; pill?: ReactNode; onClose?: () => void; onBack?: () => void; children: ReactNode; bottom?: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: '#070809', paddingTop: insets.top }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: space[5], paddingTop: space[2], minHeight: 52 }}>
        {onClose ? <CircleButton glass icon="x" label="Cancel and go back" onPress={onClose} /> : null}
        {onBack ? <CircleButton glass icon="chevronLeft" label="Back" onPress={onBack} /> : null}
        <Text variant="overline" color={labelColor} style={{ flex: 1, fontSize: 13, fontFamily: fonts.bold, letterSpacing: 1.6 }}>{label}</Text>
        {pill ?? <LocationPill />}
      </View>
      <View style={{ flex: 1, paddingHorizontal: space[5] }}>{children}</View>
      {bottom ? <View style={{ paddingHorizontal: space[5], paddingBottom: insets.bottom + space[6], gap: 10 }}>{bottom}</View> : null}
    </View>
  );
}

export function LocationPill({ text = 'Location on · ±8 m' }: { text?: string }) {
  return (
    <View style={{ height: 30, paddingHorizontal: 12, borderRadius: 15, backgroundColor: 'rgba(255,255,255,0.08)', flexDirection: 'row', alignItems: 'center', gap: 6 }}>
      <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: '#3DDC97' }} />
      <Text variant="caption" color="rgba(255,255,255,0.8)" style={{ fontSize: 12, fontFamily: fonts.semibold }}>{text}</Text>
    </View>
  );
}

/** "Someone hurt? Call 000" stays at the bottom of every SOS screen until the alert is sent. */
export function Call000() {
  return (
    <Pressable onPress={() => Linking.openURL('tel:000')} accessibilityRole="button" accessibilityLabel="Someone hurt? Call 000"
      style={({ pressed }) => ({ height: 56, borderRadius: 28, backgroundColor: 'rgba(255,255,255,0.1)', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: pressed ? 0.8 : 1 })}>
      <Icon name="phone" size={20} strokeWidth={2.2} color="#FFFFFF" />
      <Text variant="label" color="#FFFFFF" style={{ fontSize: 17 }}>Someone hurt? Call 000</Text>
    </Pressable>
  );
}

/** A dark secondary button for the SOS screens. */
export function SosButton({ icon, label, onPress }: { icon?: 'phone' | 'camera' | 'message'; label: string; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button"
      style={({ pressed }) => ({ flex: 1, height: 52, borderRadius: 26, backgroundColor: 'rgba(255,255,255,0.09)', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, opacity: pressed ? 0.8 : 1 })}>
      {icon ? <Icon name={icon} size={18} color="#FFFFFF" /> : null}
      <Text variant="label" color="#FFFFFF" style={{ fontSize: 15 }}>{label}</Text>
    </Pressable>
  );
}
