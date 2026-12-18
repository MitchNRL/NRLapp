import { useState } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { space, useTheme } from '@/theme';
import { Button } from '@/components/Buttons';
import { OptionCard, Text } from '@/components/ui';
import { leaveTypes, type LeaveType } from '@/data/sample';

/** A bottom sheet: what kind of leave? */
export default function LeaveTypeSheet() {
  const { c } = useTheme();
  const [type, setType] = useState<LeaveType>('annual');
  return (
    <View style={{ flex: 1, backgroundColor: c.surface1, padding: space[4], paddingTop: space[6], gap: space[3] }}>
      <View>
        <Text variant="title" accessibilityRole="header">What kind of leave?</Text>
        <Text variant="body" color={c.inkMuted}>Balances are as of today.</Text>
      </View>
      <View accessibilityRole="radiogroup" style={{ gap: space[2] }}>
        {leaveTypes.map((t) => (
          <OptionCard key={t.id} title={t.title} detail={t.detail} badge={t.badge} icon={t.id === 'annual' ? 'plane' : t.id === 'personal' ? 'user' : 'calendar'}
            selected={type === t.id} onSelect={() => setType(t.id)} />
        ))}
      </View>
      <Button onPress={() => { router.back(); router.push({ pathname: '/leave/new', params: { type } }); }}>Continue</Button>
    </View>
  );
}
