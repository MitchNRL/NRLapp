import { type ReactNode } from 'react';
import { Pressable, Text as RNText, TextInput, View, type StyleProp, type TextProps, type TextStyle, type ViewStyle } from 'react-native';
import * as Haptics from 'expo-haptics';
import { cardShadow, fonts, radius, size, space, type, useTheme, type TypeName } from '@/theme';
import { Icon, type IconName } from './Icon';

/* ---------- Text ---------- */
export function Text({ variant = 'body', color, style, ...rest }: TextProps & { variant?: TypeName; color?: string }) {
  const { c } = useTheme();
  return <RNText maxFontSizeMultiplier={1.3} {...rest} style={[type[variant] as TextStyle, { color: color ?? c.ink }, style]} />;
}

/** Small uppercase label above a group ("YOU", "SETTINGS"). */
export function Overline({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  const { c } = useTheme();
  return <Text variant="overline" color={c.inkSubtle} accessibilityRole="header" style={[{ marginTop: space[2], marginHorizontal: 4 }, style]}>{children}</Text>;
}

/** Section heading with an optional right-hand detail ("Still to go", "Today's run"). */
export function SectionTitle({ children, right }: { children: ReactNode; right?: ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 4, marginTop: space[2] }}>
      <Text variant="section" accessibilityRole="header">{children}</Text>
      {right}
    </View>
  );
}

export function Note({ children, center }: { children: ReactNode; center?: boolean }) {
  const { c } = useTheme();
  return <Text variant="caption" color={c.inkSubtle} style={[{ marginHorizontal: 4, lineHeight: 19 }, center ? { textAlign: 'center' } : null]}>{children}</Text>;
}

/* ---------- Card ---------- */
export function Card({ children, style, tone }: { children: ReactNode; style?: StyleProp<ViewStyle>; tone?: 'warning' | 'danger' | 'accent' }) {
  const { c, name } = useTheme();
  const tint = tone ? (tone === 'warning' ? c.warningSoft : tone === 'danger' ? c.dangerSoft : c.accentSoft) : c.surface1;
  return (
    <View style={[{ backgroundColor: tint, borderRadius: radius.card, borderWidth: 1, borderColor: tone ? 'transparent' : c.line, padding: space[4] }, cardShadow(name), style]}>
      {children}
    </View>
  );
}

/* ---------- Pill badge ---------- */
export type Tone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
export function StatusBadge({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode; dot?: boolean }) {
  const { c } = useTheme();
  const fg = tone === 'neutral' ? c.inkMuted : c[tone];
  const bg = tone === 'neutral' ? c.lens : tone === 'accent' ? c.accentSoft : c[`${tone}Soft`];
  return (
    <View style={{ height: 26, paddingHorizontal: 10, borderRadius: radius.pill, backgroundColor: bg, alignItems: 'center', justifyContent: 'center', alignSelf: 'flex-start' }}>
      <Text variant="caption" color={fg} style={{ fontFamily: fonts.bold, fontSize: 12 }}>{children}</Text>
    </View>
  );
}

/* ---------- SystemBanner (offline, syncing…) ---------- */
type BannerKind = 'offline' | 'syncing' | 'synced' | 'error';
const BANNER_ICON: Record<BannerKind, IconName> = { offline: 'cloudOff', syncing: 'sync', synced: 'check', error: 'alert' };
export function SystemBanner({ kind, title, detail }: { kind: BannerKind; title: string; detail?: string }) {
  const { c } = useTheme();
  const tone = kind === 'offline' ? 'warning' : kind === 'error' ? 'danger' : kind === 'synced' ? 'success' : 'accent';
  const fg = c[tone];
  return (
    <View accessibilityRole={kind === 'offline' || kind === 'error' ? 'alert' : undefined}
      style={{ flexDirection: 'row', gap: space[3], alignItems: 'flex-start', padding: space[4], borderRadius: radius.lg + 2, backgroundColor: tone === 'accent' ? c.accentSoft : c[`${tone}Soft`] }}>
      <View style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: c.lens, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={BANNER_ICON[kind]} size={18} strokeWidth={2} color={fg} />
      </View>
      <View style={{ flex: 1 }}>
        <Text variant="label" style={{ fontSize: 17, lineHeight: 22 }}>{title}</Text>
        {detail ? <Text variant="caption" color={c.inkMuted}>{detail}</Text> : null}
      </View>
    </View>
  );
}

/* ---------- Grouped list ---------- */
export function ListGroup({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const { c, name } = useTheme();
  return <View style={[{ backgroundColor: c.surface1, borderRadius: radius.card, borderWidth: 1, borderColor: c.line, paddingHorizontal: space[4] }, cardShadow(name), style]}>{children}</View>;
}

/** A row in a ListGroup. Rows after the first get a hairline divider. */
export function ListRow({ icon, iconTone, title, detail, onPress, chevron = true, right, first }: {
  icon?: IconName; iconTone?: 'accent' | 'danger' | 'success' | 'warning'; title: string; detail?: string; onPress?: () => void; chevron?: boolean; right?: ReactNode; first?: boolean;
}) {
  const { c } = useTheme();
  const tint = c[iconTone ?? 'accent'];
  return (
    <Pressable onPress={onPress} disabled={!onPress} accessibilityRole={onPress ? 'button' : undefined}
      style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 64, paddingVertical: 10, borderTopWidth: first ? 0 : 1, borderTopColor: c.line, opacity: pressed ? 0.7 : 1 })}>
      {icon ? (
        <View style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: c.lens, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name={icon} size={19} color={tint} strokeWidth={2} />
        </View>
      ) : null}
      <View style={{ flex: 1 }}>
        <Text variant="label" style={{ fontSize: 17, lineHeight: 22 }}>{title}</Text>
        {detail ? <Text variant="caption" color={c.inkMuted}>{detail}</Text> : null}
      </View>
      {right}
      {onPress && chevron && !right ? <Icon name="chevronRight" size={18} color={c.inkSubtle} strokeWidth={2} /> : null}
    </Pressable>
  );
}

/* ---------- StatTile ---------- */
export function StatTile({ label, value, unit, of }: { label: string; value: string | number; unit?: string; of?: number }) {
  const { c } = useTheme();
  const pct = of && typeof value === 'number' ? Math.min(100, Math.round((value / of) * 100)) : undefined;
  return (
    <Card style={{ flex: 1, gap: 4 }}>
      <Text variant="caption" color={c.inkMuted}>{label}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 6 }}>
        <Text variant="displayLg" style={{ fontVariant: ['tabular-nums'] }}>{value}</Text>
        {unit ? <Text variant="caption" color={c.inkMuted}>{unit}</Text> : null}
      </View>
      {pct !== undefined ? (
        <View style={{ height: 6, borderRadius: 3, backgroundColor: c.lens, marginTop: 8 }} accessibilityElementsHidden>
          <View style={{ width: `${pct}%`, height: 6, borderRadius: 3, backgroundColor: c.accent }} />
        </View>
      ) : null}
    </Card>
  );
}

/* ---------- Radio row (inside a ListGroup) ---------- */
export function RadioRow({ title, detail, icon, selected, onSelect, first }: { title: string; detail?: string; icon?: IconName; selected: boolean; onSelect: () => void; first?: boolean }) {
  const { c } = useTheme();
  return (
    <Pressable accessibilityRole="radio" accessibilityState={{ checked: selected }} onPress={() => { Haptics.selectionAsync(); onSelect(); }}
      style={{ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 62, paddingVertical: 8, borderTopWidth: first ? 0 : 1, borderTopColor: c.line }}>
      {icon ? <View style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: c.lens, alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={18} color={c.accent} strokeWidth={2} /></View> : null}
      <View style={{ flex: 1 }}>
        <Text variant="label" style={{ fontSize: 17, lineHeight: 22 }}>{title}</Text>
        {detail ? <Text variant="caption" color={c.inkMuted}>{detail}</Text> : null}
      </View>
      <View style={{ width: 24, height: 24, borderRadius: 12, borderWidth: 2, borderColor: selected ? c.accent : c.lineStrong, alignItems: 'center', justifyContent: 'center' }}>
        {selected ? <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: c.accent }} /> : null}
      </View>
    </Pressable>
  );
}
/** Kept for older call sites: a radio row in its own card. */
export function OptionCard(p: { title: string; detail?: string; icon?: IconName; badge?: string; selected: boolean; onSelect: () => void }) {
  return <ListGroup><RadioRow first {...p} /></ListGroup>;
}

/* ---------- TextField: soft fill, no outline until focused ---------- */
export function TextField({ label, value, onChangeText, placeholder, multiline, keyboardType, secureTextEntry, autoComplete }: {
  label: string; value: string; onChangeText: (v: string) => void; placeholder?: string; multiline?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad'; secureTextEntry?: boolean; autoComplete?: 'email' | 'password' | 'tel' | 'off';
}) {
  const { c } = useTheme();
  return (
    <View style={{ gap: 6 }}>
      <Text variant="label" color={c.inkMuted} style={{ fontSize: 13, marginHorizontal: 4 }}>{label}</Text>
      <TextInput
        value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={c.inkSubtle}
        multiline={multiline} keyboardType={keyboardType} secureTextEntry={secureTextEntry} autoComplete={autoComplete}
        autoCapitalize={keyboardType === 'email-address' || secureTextEntry ? 'none' : 'sentences'} accessibilityLabel={label}
        style={[type.bodyLg, { color: c.ink, backgroundColor: c.buttonFill, borderRadius: 16, borderWidth: 1, borderColor: c.buttonLine, paddingHorizontal: space[4], minHeight: multiline ? 96 : 54, paddingTop: multiline ? 14 : 0, textAlignVertical: multiline ? 'top' : 'center' }]}
      />
    </View>
  );
}

/* ---------- SegmentedControl: the selected option lifts on a card ---------- */
export function SegmentedControl<T extends string>({ label, options, value, onChange, labels }: { label: string; options: T[]; value: T; onChange: (v: T) => void; labels?: Partial<Record<T, string>> }) {
  const { c } = useTheme();
  return (
    <View accessibilityRole="tablist" accessibilityLabel={label} style={{ flexDirection: 'row', padding: 4, borderRadius: radius.pill, backgroundColor: c.lens }}>
      {options.map((o) => {
        const on = o === value;
        return (
          <Pressable key={o} accessibilityRole="tab" accessibilityState={{ selected: on }} onPress={() => { Haptics.selectionAsync(); onChange(o); }}
            style={{ flex: 1, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: radius.pill, backgroundColor: on ? c.surface1 : 'transparent',
              shadowColor: '#000', shadowOpacity: on ? 0.2 : 0, shadowRadius: 3, shadowOffset: { width: 0, height: 1 } }}>
            <Text variant="label" color={on ? c.ink : c.inkMuted}>{labels?.[o] ?? o}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/* ---------- Switch (green when on) ---------- */
export function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  const { c } = useTheme();
  return (
    <Pressable accessibilityRole="switch" accessibilityState={{ checked: value }} accessibilityLabel={label} hitSlop={8}
      onPress={() => { Haptics.selectionAsync(); onChange(!value); }}
      style={{ width: 52, height: 32, borderRadius: 16, padding: 2, backgroundColor: value ? c.success : c.lens }}>
      <View style={{ width: 28, height: 28, borderRadius: 14, backgroundColor: '#FFFFFF', transform: [{ translateX: value ? 20 : 0 }],
        shadowColor: '#000', shadowOpacity: 0.3, shadowRadius: 2, shadowOffset: { width: 0, height: 1 } }} />
    </Pressable>
  );
}

export function SwitchRow({ title, detail, value, onChange, first }: { title: string; detail?: string; value: boolean; onChange: (v: boolean) => void; first?: boolean }) {
  return <ListRow first={first} title={title} detail={detail} right={<Toggle value={value} onChange={onChange} label={title} />} />;
}

/* ---------- KeyValue rows (confirmation tables) ---------- */
export function KeyValue({ rows }: { rows: [string, string][] }) {
  const { c } = useTheme();
  return (
    <ListGroup>
      {rows.map(([k, v], i) => (
        <View key={k} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: space[3], minHeight: 52, alignItems: 'center', borderTopWidth: i ? 1 : 0, borderTopColor: c.line }}>
          <Text variant="body" color={c.inkMuted}>{k}</Text>
          <Text variant="label" style={{ flexShrink: 1, textAlign: 'right' }}>{v}</Text>
        </View>
      ))}
    </ListGroup>
  );
}

/** Round icon button on a lens fill (back, close). */
export function CircleButton({ icon, label, onPress, glass }: { icon: IconName; label: string; onPress: () => void; glass?: boolean }) {
  const { c } = useTheme();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={label} hitSlop={4}
      style={({ pressed }) => ({ width: 44, height: 44, borderRadius: 22, backgroundColor: glass ? 'rgba(255,255,255,0.16)' : c.lens, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.7 : 1 })}>
      <Icon name={icon} size={22} strokeWidth={2} color={glass ? '#FFFFFF' : c.ink} />
    </Pressable>
  );
}

export { size };
