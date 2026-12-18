import { useState, type ReactNode } from 'react';
import { Pressable, Switch, Text as RNText, TextInput, View, type StyleProp, type TextProps, type TextStyle, type ViewStyle } from 'react-native';
import * as Haptics from 'expo-haptics';
import { cardShadow, fonts, radius, size, space, type, useTheme, type TypeName } from '@/theme';
import { Icon, type IconName } from './Icon';

/* ---------- Text ---------- */
export function Text({ variant = 'body', color, style, ...rest }: TextProps & { variant?: TypeName; color?: string }) {
  const { c } = useTheme();
  return <RNText {...rest} style={[type[variant] as TextStyle, { color: color ?? c.ink }, style]} />;
}

export function Overline({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  const { c } = useTheme();
  return <Text variant="overline" color={c.inkMuted} accessibilityRole="header" style={style}>{children}</Text>;
}

export function Note({ children, center }: { children: ReactNode; center?: boolean }) {
  const { c } = useTheme();
  return <Text variant="caption" color={c.inkMuted} style={center ? { textAlign: 'center' } : undefined}>{children}</Text>;
}

/* ---------- Card ---------- */
export function Card({ children, style, accent }: { children: ReactNode; style?: StyleProp<ViewStyle>; accent?: 'accent' | 'warning' }) {
  const { c, name } = useTheme();
  return (
    <View style={[{ backgroundColor: c.surface1, borderRadius: radius.lg, borderWidth: 1, borderColor: accent ? c[accent] : c.line, padding: space[4] }, cardShadow(name), style]}>
      {children}
    </View>
  );
}

/* ---------- StatusBadge ---------- */
export type Tone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';
export function StatusBadge({ tone = 'neutral', children, dot = true }: { tone?: Tone; children: ReactNode; dot?: boolean }) {
  const { c } = useTheme();
  const fg = tone === 'neutral' ? c.inkMuted : c[tone];
  const bg = tone === 'neutral' ? c.surface2 : tone === 'accent' ? c.accentSoft : c[`${tone}Soft`];
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.sm, backgroundColor: bg, alignSelf: 'flex-start' }}>
      {dot ? <View style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: fg }} /> : null}
      <Text variant="caption" color={fg} style={{ fontFamily: fonts.semibold }}>{children}</Text>
    </View>
  );
}

/* ---------- SystemBanner ---------- */
const BANNER_ICON: Record<BannerKind, IconName> = { tracking: 'navigation', offline: 'wifiOff', syncing: 'sync', synced: 'check', error: 'alert' };
type BannerKind = 'tracking' | 'offline' | 'syncing' | 'synced' | 'error';
export function SystemBanner({ kind, title, detail }: { kind: BannerKind; title: string; detail?: string }) {
  const { c } = useTheme();
  const tone = kind === 'offline' ? 'warning' : kind === 'error' ? 'danger' : kind === 'synced' ? 'success' : 'accent';
  const fg = c[tone];
  const bg = kind === 'tracking' || kind === 'syncing' ? c.surface1 : c[`${tone}Soft` as 'warningSoft'];
  return (
    <View
      accessibilityRole={kind === 'offline' || kind === 'error' ? 'alert' : undefined}
      style={{ flexDirection: 'row', gap: space[3], alignItems: 'center', padding: space[3], borderRadius: radius.lg, backgroundColor: bg, borderWidth: 1, borderColor: kind === 'tracking' || kind === 'syncing' ? c.line : 'transparent' }}>
      <View style={{ width: 32, height: 32, borderRadius: 16, backgroundColor: kind === 'offline' ? fg : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={BANNER_ICON[kind]} size={18} strokeWidth={2} color={kind === 'offline' ? c.bg : fg} />
      </View>
      <View style={{ flex: 1 }}>
        <Text variant="label">{title}</Text>
        {detail ? <Text variant="caption" color={c.inkMuted}>{detail}</Text> : null}
      </View>
    </View>
  );
}

/* ---------- ListGroup / ListRow ---------- */
export function ListGroup({ children }: { children: ReactNode }) {
  const { c, name } = useTheme();
  return <View style={[{ backgroundColor: c.surface1, borderRadius: radius.lg, borderWidth: 1, borderColor: c.line, overflow: 'hidden' }, cardShadow(name)]}>{children}</View>;
}

export function ListRow({ icon, title, detail, onPress, chevron = true, right }: { icon?: IconName; title: string; detail?: string; onPress?: () => void; chevron?: boolean; right?: ReactNode }) {
  const { c } = useTheme();
  const row: ViewStyle = { flexDirection: 'row', alignItems: 'center', gap: space[3], minHeight: size.hitPrimary, paddingHorizontal: space[4], paddingVertical: space[3] };
  const ic: ViewStyle = { width: 36, height: 36, borderRadius: 10, backgroundColor: c.surface2, alignItems: 'center', justifyContent: 'center' };
  return (
    <Pressable onPress={onPress} disabled={!onPress} accessibilityRole={onPress ? 'button' : undefined}
      style={({ pressed }) => [row, pressed ? { backgroundColor: c.surface2 } : null]}>
      {icon ? <View style={ic}><Icon name={icon} size={20} color={c.accent} /></View> : null}
      <View style={{ flex: 1 }}>
        <Text variant="label" style={{ fontSize: 16, lineHeight: 22 }}>{title}</Text>
        {detail ? <Text variant="caption" color={c.inkMuted}>{detail}</Text> : null}
      </View>
      {right}
      {onPress && chevron ? <Icon name="chevronRight" size={20} color={c.inkSubtle} /> : null}
    </Pressable>
  );
}

/* ---------- StatTile ---------- */
export function StatTile({ label, value, unit, of }: { label: string; value: string | number; unit?: string; of?: number }) {
  const { c } = useTheme();
  const pct = of && typeof value === 'number' ? Math.min(100, Math.round((value / of) * 100)) : undefined;
  return (
    <Card style={{ flex: 1, gap: 4 }}>
      <Text variant="caption" color={c.inkMuted} style={{ fontSize: 14 }}>{label}</Text>
      <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4 }}>
        <Text variant="displayLg" style={{ fontVariant: ['tabular-nums'] }}>{value}</Text>
        {unit ? <Text variant="body" color={c.inkMuted}>{unit}</Text> : null}
      </View>
      {pct !== undefined ? (
        <View style={{ height: 4, borderRadius: 2, backgroundColor: c.surface3 }} accessibilityElementsHidden>
          <View style={{ width: `${pct}%`, height: 4, borderRadius: 2, backgroundColor: c.accent }} />
        </View>
      ) : null}
    </Card>
  );
}

/* ---------- OptionCard (single choice) ---------- */
export function OptionCard({ title, detail, icon, badge, selected, onSelect }: { title: string; detail?: string; icon?: IconName; badge?: string; selected: boolean; onSelect: () => void }) {
  const { c } = useTheme();
  return (
    <Pressable accessibilityRole="radio" accessibilityState={{ checked: selected }} onPress={() => { Haptics.selectionAsync(); onSelect(); }}
      style={{ flexDirection: 'row', alignItems: 'center', gap: space[3], minHeight: 64, padding: space[3], paddingHorizontal: space[4], borderRadius: radius.lg, borderWidth: selected ? 1.5 : 1, borderColor: selected ? c.accent : c.line, backgroundColor: selected ? c.accentSoft : c.surface1 }}>
      {icon ? <View style={{ width: 36, height: 36, borderRadius: 10, backgroundColor: c.surface2, alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={20} color={c.accent} /></View> : null}
      <View style={{ flex: 1, gap: 2 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[2], flexWrap: 'wrap' }}>
          <Text variant="label" style={{ fontSize: 16 }}>{title}</Text>
          {badge ? <StatusBadge tone="accent" dot={false}>{badge}</StatusBadge> : null}
        </View>
        {detail ? <Text variant="caption" color={c.inkMuted} style={{ fontSize: 14 }}>{detail}</Text> : null}
      </View>
      <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: selected ? c.accent : c.lineStrong, alignItems: 'center', justifyContent: 'center' }}>
        {selected ? <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: c.accent }} /> : null}
      </View>
    </Pressable>
  );
}

/* ---------- TextField ---------- */
export function TextField({ label, value, onChangeText, placeholder, multiline, keyboardType, secureTextEntry, autoComplete }: {
  label: string; value: string; onChangeText: (v: string) => void; placeholder?: string; multiline?: boolean;
  keyboardType?: 'default' | 'email-address' | 'phone-pad'; secureTextEntry?: boolean; autoComplete?: 'email' | 'password' | 'tel' | 'off';
}) {
  const { c } = useTheme();
  const [focus, setFocus] = useState(false);
  return (
    <View style={{ gap: 6 }}>
      <Text variant="label">{label}</Text>
      <TextInput
        value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor={c.inkSubtle}
        multiline={multiline} keyboardType={keyboardType} secureTextEntry={secureTextEntry} autoComplete={autoComplete}
        autoCapitalize={keyboardType === 'email-address' || secureTextEntry ? 'none' : 'sentences'}
        accessibilityLabel={label} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
        style={[type.bodyLg, { color: c.ink, backgroundColor: c.surface2, borderRadius: radius.md, borderWidth: focus ? 2 : 1, borderColor: focus ? c.focus : c.lineStrong, paddingHorizontal: space[4], minHeight: multiline ? 104 : size.hitPrimary, paddingTop: multiline ? 14 : 0, textAlignVertical: multiline ? 'top' : 'center' }]}
      />
    </View>
  );
}

/* ---------- SegmentedControl ---------- */
export function SegmentedControl<T extends string>({ label, options, value, onChange }: { label: string; options: T[]; value: T; onChange: (v: T) => void }) {
  const { c } = useTheme();
  return (
    <View accessibilityRole="tablist" accessibilityLabel={label} style={{ flexDirection: 'row', padding: 4, borderRadius: radius.pill, backgroundColor: c.surface2, borderWidth: 1, borderColor: c.line }}>
      {options.map((o) => {
        const on = o === value;
        return (
          <Pressable key={o} accessibilityRole="tab" accessibilityState={{ selected: on }} onPress={() => { Haptics.selectionAsync(); onChange(o); }}
            style={{ flex: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: radius.pill, backgroundColor: on ? c.surface3 : 'transparent', borderWidth: on ? 1 : 0, borderColor: c.lineStrong }}>
            <Text variant="label" color={on ? c.ink : c.inkMuted}>{o}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

/* ---------- QuantityStepper ---------- */
export function QuantityStepper({ label, value, onChange, max = 99 }: { label: string; value: number; onChange: (v: number) => void; max?: number }) {
  const { c } = useTheme();
  const btn = (dir: -1 | 1) => {
    const disabled = dir < 0 ? value <= 0 : value >= max;
    return (
      <Pressable accessibilityRole="button" accessibilityLabel={`${dir < 0 ? 'Fewer' : 'More'} ${label.toLowerCase()}`} disabled={disabled}
        onPress={() => { Haptics.selectionAsync(); onChange(value + dir); }}
        style={({ pressed }) => ({ width: size.hitPrimary, height: size.hitPrimary, borderRadius: radius.md, borderWidth: 1, borderColor: c.lineStrong, backgroundColor: pressed ? c.surface3 : c.surface2, alignItems: 'center', justifyContent: 'center', opacity: disabled ? 0.4 : 1 })}>
        <Icon name={dir < 0 ? 'minus' : 'plus'} size={24} strokeWidth={2} />
      </Pressable>
    );
  };
  return (
    <View accessibilityRole="adjustable" accessibilityLabel={label} accessibilityValue={{ now: value, min: 0, max }}
      style={{ flexDirection: 'row', alignItems: 'center', gap: space[3], padding: space[3], paddingLeft: space[4], borderRadius: radius.lg, backgroundColor: c.surface1, borderWidth: 1, borderColor: c.line }}>
      <Text variant="label" style={{ flex: 1, fontSize: 16, lineHeight: 22 }}>{label}</Text>
      {btn(-1)}
      <Text variant="displayMd" style={{ minWidth: 40, textAlign: 'center', fontVariant: ['tabular-nums'] }}>{value}</Text>
      {btn(1)}
    </View>
  );
}

/* ---------- SwitchRow ---------- */
export function SwitchRow({ title, detail, value, onChange, first }: { title: string; detail?: string; value: boolean; onChange: (v: boolean) => void; first?: boolean }) {
  const { c } = useTheme();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: space[3], paddingHorizontal: space[4], paddingVertical: 14, borderTopWidth: first ? 0 : 1, borderTopColor: c.line }}>
      <View style={{ flex: 1 }}>
        <Text variant="label" style={{ fontSize: 16, lineHeight: 22 }}>{title}</Text>
        {detail ? <Text variant="caption" color={c.inkMuted}>{detail}</Text> : null}
      </View>
      <Switch value={value} onValueChange={onChange} accessibilityLabel={title}
        trackColor={{ true: c.accent, false: c.lineStrong }} thumbColor="#FFFFFF" ios_backgroundColor={c.lineStrong} />
    </View>
  );
}

/* ---------- KeyValue rows (confirmation tables) ---------- */
export function KeyValue({ rows }: { rows: [string, string][] }) {
  const { c } = useTheme();
  return (
    <View style={{ borderRadius: radius.md, backgroundColor: c.surface2, overflow: 'hidden' }}>
      {rows.map(([k, v], i) => (
        <View key={k} style={{ flexDirection: 'row', justifyContent: 'space-between', gap: space[3], paddingHorizontal: space[4], paddingVertical: space[3], borderTopWidth: i ? 1 : 0, borderTopColor: c.line }}>
          <Text variant="body" color={c.inkMuted}>{k}</Text>
          <Text variant="label" style={{ flexShrink: 1, textAlign: 'right' }}>{v}</Text>
        </View>
      ))}
    </View>
  );
}
