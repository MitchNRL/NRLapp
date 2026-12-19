import { useState, type ReactNode } from 'react';
import { Modal, Pressable, ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';
import { fonts, primaryShadow, radius, space, useTheme } from '@/theme';
import { Icon, type IconName } from './Icon';
import { Text } from './ui';

/* ---------- Bottom sheet ---------- */
export function Sheet({ open, onClose, children }: { open: boolean; onClose: () => void; children: ReactNode }) {
  const { c } = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={onClose} statusBarTranslucent>
      <View style={{ flex: 1, justifyContent: 'flex-end' }}>
        <Pressable accessibilityLabel="Close" onPress={onClose} style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.55)' }} />
        <View style={{ backgroundColor: c.surface1, borderTopLeftRadius: radius.xl, borderTopRightRadius: radius.xl, paddingTop: 10, paddingHorizontal: space[4], paddingBottom: insets.bottom + space[6], maxHeight: '88%' }}>
          <View style={{ alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: c.lens, marginBottom: 12 }} />
          {children}
        </View>
      </View>
    </Modal>
  );
}

/* ---------- NumberPad: type a count with gloves on ---------- */
export function NumberPad({ open, title, value, max = 9999, onDone, onCancel }: { open: boolean; title: string; value: number; max?: number; onDone: (n: number) => void; onCancel: () => void }) {
  const { c } = useTheme();
  const [entry, setEntry] = useState('');
  const maxLen = String(max).length;
  const close = () => { setEntry(''); onCancel(); };
  const key = (d: string) => { Haptics.selectionAsync(); setEntry((e) => (e + d).replace(/^0+(?=\d)/, '').slice(0, maxLen)); };
  const done = () => {
    if (entry === '') return close();
    onDone(Math.min(parseInt(entry, 10), max));
    setEntry('');
  };
  const Key = ({ label, onPress, icon, primary }: { label?: string; onPress: () => void; icon?: IconName; primary?: boolean }) => (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={icon ? 'Delete' : label}
      style={({ pressed }) => ({ flex: 1, height: 62, borderRadius: 18, backgroundColor: primary ? c.primaryFill : c.lens, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.7 : 1 })}>
      {icon ? <Icon name={icon} size={26} strokeWidth={2} /> : (
        <Text style={primary ? { fontFamily: fonts.semibold, fontSize: 18 } : { fontFamily: fonts.display, fontSize: 30, lineHeight: 34 }} color={primary ? c.onPrimary : c.ink}>{label}</Text>
      )}
    </Pressable>
  );
  const rows = [['1', '2', '3'], ['4', '5', '6'], ['7', '8', '9']];
  return (
    <Sheet open={open} onClose={close}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Text variant="label" style={{ fontSize: 17 }}>{title}</Text>
        <Pressable onPress={close} accessibilityRole="button" hitSlop={8}><Text variant="label" color={c.inkMuted}>Cancel</Text></Pressable>
      </View>
      <Text accessibilityLiveRegion="polite" style={{ textAlign: 'center', fontFamily: fonts.display, fontSize: 72, lineHeight: 80, fontVariant: ['tabular-nums'] }} color={entry === '' ? c.inkSubtle : c.ink}>
        {entry === '' ? String(value) : entry}
      </Text>
      <Text variant="caption" color={c.inkSubtle} style={{ textAlign: 'center', marginBottom: space[3] }}>{entry === '' ? 'Type the new total' : 'Tap Done to save'}</Text>
      <View style={{ gap: 8 }}>
        {rows.map((r) => <View key={r[0]} style={{ flexDirection: 'row', gap: 8 }}>{r.map((d) => <Key key={d} label={d} onPress={() => key(d)} />)}</View>)}
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Key icon="backspace" onPress={() => setEntry((e) => e.slice(0, -1))} />
          <Key label="0" onPress={() => key('0')} />
          <Key label="Done" primary onPress={done} />
        </View>
      </View>
    </Sheet>
  );
}

/* ---------- QuantityStepper: tap the number to type it ---------- */
export function QuantityStepper({ label, help = 'Tap to type', value, onChange, max = 9999, quickAdd }: { label: string; help?: string; value: number; onChange: (v: number) => void; max?: number; quickAdd?: number[] }) {
  const { c } = useTheme();
  const [pad, setPad] = useState(false);
  const set = (v: number) => { Haptics.selectionAsync(); onChange(Math.max(0, Math.min(max, v))); };
  return (
    <View accessibilityLabel={label} style={{ padding: space[4], paddingRight: space[3], borderRadius: radius.card, backgroundColor: c.surface1, borderWidth: 1, borderColor: c.line }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <View style={{ flex: 1 }}>
          <Text variant="label" style={{ fontSize: 17, lineHeight: 22 }}>{label}</Text>
          <Text variant="caption" color={c.inkMuted}>{help}</Text>
        </View>
        <Pressable onPress={() => set(value - 1)} disabled={value <= 0} accessibilityRole="button" accessibilityLabel={`Fewer ${label.toLowerCase()}`}
          style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: c.lens, alignItems: 'center', justifyContent: 'center', opacity: value <= 0 ? 0.35 : 1 }}>
          <Icon name="minus" size={22} strokeWidth={2.2} />
        </Pressable>
        <Pressable onPress={() => setPad(true)} accessibilityRole="button" accessibilityLabel={`${label}: ${value}. Tap to type a number`}
          style={{ minWidth: 92, height: 60, paddingHorizontal: 8, borderRadius: 14, backgroundColor: c.bg, borderBottomWidth: 2, borderBottomColor: c.accent, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontFamily: fonts.display, fontSize: 40, lineHeight: 44, fontVariant: ['tabular-nums'] }}>{value}</Text>
        </Pressable>
        <Pressable onPress={() => set(value + 1)} disabled={value >= max} accessibilityRole="button" accessibilityLabel={`More ${label.toLowerCase()}`}
          style={[{ width: 52, height: 52, borderRadius: 26, backgroundColor: c.primaryFill, alignItems: 'center', justifyContent: 'center' }, primaryShadow]}>
          <Icon name="plus" size={22} strokeWidth={2.4} color={c.onPrimary} />
        </Pressable>
      </View>
      {quickAdd?.length ? (
        <View style={{ flexDirection: 'row', gap: 8, marginTop: space[3] }}>
          {quickAdd.map((n) => (
            <Pressable key={n} onPress={() => set(value + n)} accessibilityRole="button" accessibilityLabel={`Add ${n}`}
              style={({ pressed }) => ({ flex: 1, height: 44, borderRadius: 22, backgroundColor: c.lens, alignItems: 'center', justifyContent: 'center', opacity: pressed ? 0.7 : 1 })}>
              <Text style={{ fontFamily: fonts.display, fontSize: 17 }}>+{n}</Text>
            </Pressable>
          ))}
        </View>
      ) : null}
      <NumberPad open={pad} title={label} value={value} max={max} onCancel={() => setPad(false)} onDone={(n) => { onChange(n); setPad(false); }} />
    </View>
  );
}

/* ---------- FleetPicker: prime movers or trailers used today ---------- */
export type FleetOption = { id: string; rego: string; model: string };
export function FleetPicker({ label, icon, prefix = '', options, value, onChange, max = 3, emptyHint, first }: {
  label: string; icon: IconName; prefix?: string; options: FleetOption[]; value: string[]; onChange: (ids: string[]) => void; max?: number; emptyHint: string; first?: boolean;
}) {
  const { c } = useTheme();
  const [open, setOpen] = useState(false);
  const picked = options.filter((o) => value.includes(o.id));
  const none = picked.length === 0;
  const toggle = (id: string) => { Haptics.selectionAsync(); onChange(value.includes(id) ? value.filter((x) => x !== id) : [...value, id].slice(0, max)); };
  return (
    <>
      <Pressable onPress={() => setOpen(true)} accessibilityRole="button" accessibilityLabel={`${label}: ${none ? 'not entered' : picked.map((o) => o.id).join(', ')}`}
        style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 66, paddingVertical: 10, borderTopWidth: first ? 0 : 1, borderTopColor: c.line, opacity: pressed ? 0.7 : 1 })}>
        <View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: c.lens, alignItems: 'center', justifyContent: 'center' }}><Icon name={icon} size={20} /></View>
        <View style={{ flex: 1 }}>
          <Text variant="caption" color={c.inkMuted} style={{ fontSize: 12, lineHeight: 16 }}>{label}</Text>
          <Text variant="label" color={none ? c.warning : c.ink} style={{ fontSize: 17, lineHeight: 22 }}>{none ? 'Not entered' : picked.map((o) => prefix + o.id).join(' + ')}</Text>
          <Text variant="caption" color={c.inkMuted} numberOfLines={1}>{none ? emptyHint : picked.map((o) => o.rego).join(' · ')}</Text>
        </View>
        <Text variant="label" color={c.accent} style={{ fontSize: 14 }}>{none ? 'Add' : 'Change'}</Text>
      </Pressable>
      <Sheet open={open} onClose={() => setOpen(false)}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: space[3] }}>
          <View>
            <Text variant="section" style={{ fontSize: 20 }}>{label}</Text>
            <Text variant="caption" color={c.inkMuted}>Tick everything you used today</Text>
          </View>
          <Pressable onPress={() => setOpen(false)} accessibilityRole="button" style={{ height: 40, paddingHorizontal: 16, borderRadius: 20, backgroundColor: c.primaryFill, justifyContent: 'center' }}>
            <Text variant="label" color={c.onPrimary}>Done</Text>
          </Pressable>
        </View>
        <View style={{ height: 46, borderRadius: 23, backgroundColor: c.lens, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, marginBottom: 6 }}>
          <Icon name="search" size={18} color={c.inkSubtle} />
          <Text variant="body" color={c.inkSubtle}>Fleet number or rego</Text>
        </View>
        <ScrollView>
          {options.map((o) => {
            const on = value.includes(o.id);
            return (
              <Pressable key={o.id} onPress={() => toggle(o.id)} accessibilityRole="checkbox" accessibilityState={{ checked: on }}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 64, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: c.line }}>
                <View style={{ width: 26, height: 26, borderRadius: 8, borderWidth: 2, borderColor: on ? c.accent : c.lineStrong, backgroundColor: on ? c.accent : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
                  {on ? <Icon name="check" size={16} strokeWidth={3} color={c.onAccent} /> : null}
                </View>
                <View style={{ flex: 1 }}>
                  <Text variant="label" style={{ fontSize: 17, lineHeight: 22 }}>{o.id}</Text>
                  <Text variant="caption" color={c.inkMuted}>{o.rego} · {o.model}</Text>
                </View>
              </Pressable>
            );
          })}
        </ScrollView>
      </Sheet>
    </>
  );
}
