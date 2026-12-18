import { Linking, Pressable, View } from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { radius, space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { BackHeader, Screen } from '@/components/Chrome';
import { Icon } from '@/components/Icon';
import { Text } from '@/components/ui';
import { sosCategories, type SosCategory } from '@/data/sample';

/** Step 2: choosing a category sends the alert at once. */
export default function SosCategoryScreen() {
  const { c } = useTheme();
  const online = useApp((s) => s.online);
  const send = useApp((s) => s.sendSos);

  const pick = (id: SosCategory) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    // Build step 3: call the sos-send Edge Function. If it can't be reached, fall back to a text message.
    if (online) { send(id); router.replace('/sos/sent'); } else { send(id, true); router.replace({ pathname: '/sos/no-signal', params: { id } }); }
  };

  return (
    <Screen header={<BackHeader close danger sos={false} subtitle="Your alert sends as soon as you choose" title="What happened?" onBack={() => router.dismiss()} />}>
      <Pressable accessibilityRole="button" accessibilityLabel="Call 000. Someone is hurt or in danger" onPress={() => Linking.openURL('tel:000')}
        style={({ pressed }) => ({ flexDirection: 'row', alignItems: 'center', gap: space[3], padding: space[4], borderRadius: radius.lg, backgroundColor: c.dangerFill, opacity: pressed ? 0.85 : 1 })}>
        <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' }}><Icon name="phone" size={22} color={c.onDanger} /></View>
        <View>
          <Text variant="label" color={c.onDanger} style={{ fontSize: 17 }}>Call 000</Text>
          <Text variant="caption" color={c.onDanger}>Someone is hurt or in danger</Text>
        </View>
      </Pressable>
      <View accessibilityRole="radiogroup" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space[3] }}>
        {sosCategories.map((cat) => (
          <Pressable key={cat.id} accessibilityRole="button" accessibilityLabel={`Send SOS: ${cat.label}`} onPress={() => pick(cat.id)}
            style={({ pressed }) => ({ width: '48%', flexGrow: 1, minHeight: 124, padding: space[4], gap: space[4], borderRadius: radius.lg, borderWidth: 1, borderColor: pressed ? c.danger : c.line, backgroundColor: pressed ? c.dangerSoft : c.surface1 })}>
            <View style={{ width: 40, height: 40, borderRadius: 12, backgroundColor: c.surface2, alignItems: 'center', justifyContent: 'center' }}><Icon name={cat.icon} size={22} /></View>
            <Text variant="label" style={{ fontSize: 16, lineHeight: 21 }}>{cat.label}</Text>
          </Pressable>
        ))}
      </View>
      <Text variant="body" color={c.inkMuted}>Your name, truck, run and location go with the alert to the 24/7 number and the fleet manager.</Text>
    </Screen>
  );
}
