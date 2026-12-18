import { View } from 'react-native';
import { router } from 'expo-router';
import { space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { AppHeader, Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { Card, Overline, StatTile, StatusBadge, Text } from '@/components/ui';
import { leaveBalances } from '@/data/sample';

const STATUS = { pending: ['Pending', 'warning'], approved: ['Approved', 'success'], declined: ['Declined', 'danger'] } as const;

export default function LeaveHome() {
  const { c } = useTheme();
  const leave = useApp((s) => s.leave);
  return (
    <Screen tabs header={<AppHeader subtitle="Balances as of today" title="Leave" />}>
      <View style={{ flexDirection: 'row', gap: space[3] }}>
        <StatTile label="Annual leave" value={leaveBalances.annual.days} unit="days" of={leaveBalances.annual.of} />
        <StatTile label="Personal / sick" value={leaveBalances.personal.days} unit="days" of={leaveBalances.personal.of} />
      </View>
      <Button icon="plus" onPress={() => router.push('/leave/type')}>New leave request</Button>
      <Overline>Your requests</Overline>
      {leave.map((r) => {
        const [label, tone] = STATUS[r.status];
        return (
          <Card key={r.id} style={{ flexDirection: 'row', alignItems: 'center', gap: space[3] }}>
            <View style={{ flex: 1 }}>
              <Text variant="label" style={{ fontSize: 17 }}>{r.dates}</Text>
              <Text variant="caption" color={c.inkMuted}>{r.detail}</Text>
            </View>
            <StatusBadge tone={tone}>{label}</StatusBadge>
          </Card>
        );
      })}
    </Screen>
  );
}
