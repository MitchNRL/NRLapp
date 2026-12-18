import { View } from 'react-native';
import { colors, radius, space, ThemeProvider, useTheme, type ThemeName } from '@/theme';
import { useApp, type ThemeSetting } from '@/store/app';
import { BackHeader, Screen } from '@/components/Chrome';
import { Card, Note, Overline, SegmentedControl, Text } from '@/components/ui';

const OPTIONS = ['Auto', 'Dark', 'Daylight'] as const;
const TO_SETTING: Record<(typeof OPTIONS)[number], ThemeSetting> = { Auto: 'auto', Dark: 'dark', Daylight: 'daylight' };

export default function DisplaySettings() {
  const { c } = useTheme();
  const theme = useApp((s) => s.settings.theme);
  const update = useApp((s) => s.updateSettings);
  const current = OPTIONS.find((o) => TO_SETTING[o] === theme) ?? 'Auto';
  return (
    <Screen tabs header={<BackHeader subtitle="Settings" title="Display" />}>
      <SegmentedControl label="Theme" options={[...OPTIONS]} value={current} onChange={(o) => update({ theme: TO_SETTING[o] })} />
      <Text variant="body" color={c.inkMuted}>
        <Text variant="label">Auto</Text> follows your phone: dark at night, daylight in the day. Choose <Text variant="label">Daylight</Text> if the screen is hard to read in full sun.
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
    <ThemeProvider force={name}>
      <View style={{ flex: 1, borderRadius: radius.lg, backgroundColor: p.bg, borderWidth: 1, borderColor: p.line, padding: space[3], gap: space[2] }}>
        <Overline>{name === 'dark' ? 'Dark' : 'Daylight'}</Overline>
        <Card style={{ padding: space[3] }}>
          <Text variant="title" style={{ fontVariant: ['tabular-nums'] }}>03:42:18</Text>
          <Text variant="caption" color={p.inkMuted}>4 of 11 stops</Text>
        </Card>
        <View style={{ height: 28, borderRadius: 10, backgroundColor: p.accent }} />
      </View>
    </ThemeProvider>
  );
}
