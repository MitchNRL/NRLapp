import { View } from 'react-native';
import { router } from 'expo-router';
import { fonts, onPhoto, space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { PhotoHeader, PhotoOverline, PhotoScreen, PhotoTopBar } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { SectionTitle, StatTile, StatusBadge, Text } from '@/components/ui';
import { leaveBalances, leaveBalancesUpdated } from '@/data/sample';

const TONE = { pending: 'warning', approved: 'success', declined: 'neutral' } as const;
const WORD = { pending: 'Pending', approved: 'Approved', declined: 'Declined' } as const;

/** Leave: annual leave left on the photo, balances, and your requests. Managers approve in the dashboard. */
export default function Leave() {
  const { c } = useTheme();
  const leave = useApp((s) => s.leave);
  const waiting = leave.filter((l) => l.status === 'pending').length;
  return (
    <PhotoScreen header={
      <PhotoHeader photo="sunrise" height={300} imageTop={-60} top={<PhotoTopBar title="Leave" subtitle={leaveBalancesUpdated} />}>
        <PhotoOverline>Annual leave left</PhotoOverline>
        <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 10, marginTop: 2 }}>
          <Text color={onPhoto.ink} style={{ fontFamily: fonts.display, fontSize: 64, lineHeight: 66 }}>{leaveBalances.annual.days}</Text>
          <Text variant="label" color="rgba(255,255,255,0.85)" style={{ fontSize: 17 }}>days</Text>
        </View>
        <Text variant="body" color={onPhoto.muted}>{waiting ? `${waiting} ${waiting === 1 ? 'request' : 'requests'} waiting for approval` : 'Nothing waiting for approval'}</Text>
      </PhotoHeader>
    }>
      <Button icon="plane" onPress={() => router.push('/leave/new')}>New leave request</Button>
      <View style={{ flexDirection: 'row', gap: space[3] }}>
        <StatTile label="Annual" value={leaveBalances.annual.days} unit={`of ${leaveBalances.annual.of}`} of={leaveBalances.annual.of} />
        <StatTile label="Personal / sick" value={leaveBalances.personal.days} unit={`of ${leaveBalances.personal.of}`} of={leaveBalances.personal.of} />
      </View>
      <SectionTitle>Your requests</SectionTitle>
      <View style={{ paddingHorizontal: 4 }}>
        {leave.map((l) => (
          <View key={l.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 64, borderBottomWidth: 1, borderBottomColor: c.line }}>
            <View style={{ flex: 1 }}>
              <Text variant="label" style={{ fontSize: 16 }}>{l.dates}</Text>
              <Text variant="caption" color={c.inkMuted}>{l.detail}</Text>
            </View>
            <StatusBadge tone={TONE[l.status]}>{WORD[l.status]}</StatusBadge>
          </View>
        ))}
      </View>
    </PhotoScreen>
  );
}
