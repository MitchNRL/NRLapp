import { View } from 'react-native';
import { colors, fonts, space, useTheme, type ThemeName } from '@/theme';
import { useApp, type ThemeSetting } from '@/store/app';
import { Screen } from '@/components/Chrome';
import { Note, SegmentedControl, Text } from '@/components/ui';

export default function DisplaySettings() {
  const { c } = useTheme();
  const theme = useApp((s) => s.settings.theme);
  const update = useApp((s) => s.updateSettings);
  return (
    <Screen title="Display" subtitle="Settings">
      <SegmentedControl<ThemeSetting> label="Theme" options={['auto', 'dark', 'daylight']} labels={{ auto: 'Auto', dark: 'Dark', daylight: 'Daylight' }} value={theme} onChange={(t) => update({ theme: t })} />
      <Text variant="body" color={c.inkMuted} style={{ marginHorizontal: 4 }}>
        <Text variant="label">Auto</Text> follows your phone: dark at night, daylight in the day. Pick <Text variant="label">Daylight</Text> if the screen is hard to read in full sun.
      </Text>
      <View style={{ flexDirection: 'row', gap: space[3] }}>
        <Preview name="dark" />
        <Preview name="daylight" />
      </View>
      <Note>Text size follows your phone’s own text size setting. The sign-in screen always stays dark.</Note>
    </Screen>
  );
}

function Preview({ name }: { name: ThemeName }) {
  const p = colors[name];
  return (
    <View style={{ flex: 1, borderRadius: 20, backgroundColor: p.bg, borderWidth: 1, borderColor: 'rgba(128,128,128,0.25)', padding: 12, gap: 8 }}>
      <Text variant="overline" color={p.inkMuted} style={{ fontSize: 11 }}>{name === 'dark' ? 'Dark' : 'Daylight'}</Text>
      <View style={{ padding: 10, borderRadius: 14, backgroundColor: p.surface1 }}>
        <Text color={p.ink} style={{ fontFamily: fonts.display, fontSize: 22, lineHeight: 24 }}>03:42:18</Text>
        <Text variant="caption" color={p.inkMuted} style={{ fontSize: 11 }}>4 of 11 stops</Text>
      </View>
      <View style={{ height: 30, borderRadius: 15, backgroundColor: p.primaryFill }} />
    </View>
  );
}
