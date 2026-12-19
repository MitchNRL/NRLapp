import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { space } from '@/theme';
import { useApp } from '@/store/app';
import { Call000, SosFrame } from '@/components/Sos';
import { Icon } from '@/components/Icon';
import { Text } from '@/components/ui';
import { sosCategories, type SosCategory } from '@/data/sample';

/** Step 2: choosing a category sends the alert at once. */
export default function SosCategoryScreen() {
  const online = useApp((s) => s.online);
  const send = useApp((s) => s.sendSos);
  const pick = (id: SosCategory) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    // Build step 3: call the sos-send Edge Function. If it can't be reached, fall back to a text message.
    if (online) { send(id); router.replace('/sos/sent'); } else { send(id, true); router.replace({ pathname: '/sos/no-signal', params: { id } }); }
  };
  return (
    <SosFrame label="Emergency" onBack={() => router.back()} bottom={<Call000 />}>
      <Text variant="heading" color="#FFFFFF" style={{ marginTop: space[6] }}>What happened?</Text>
      <Text variant="bodyLg" color="rgba(255,255,255,0.72)" style={{ marginTop: 6 }}>Tap one. Your alert sends straight away.</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: space[5] }}>
        {sosCategories.map((cat) => (
          <Pressable key={cat.id} accessibilityRole="button" accessibilityLabel={`Send SOS: ${cat.label}`} onPress={() => pick(cat.id)}
            style={({ pressed }) => ({ width: '48%', flexGrow: 1, height: 118, padding: 16, borderRadius: 24, backgroundColor: pressed ? '#2A1215' : '#15171B', justifyContent: 'space-between' })}>
            <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(229,51,59,0.16)', alignItems: 'center', justifyContent: 'center' }}>
              <Icon name={cat.icon} size={22} strokeWidth={2} color="#FF6B72" />
            </View>
            <Text variant="label" color="#FFFFFF" style={{ fontSize: 17, lineHeight: 22 }}>{cat.label}</Text>
          </Pressable>
        ))}
      </View>
    </SosFrame>
  );
}
