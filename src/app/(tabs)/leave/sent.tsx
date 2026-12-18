import { router, useLocalSearchParams } from 'expo-router';
import { BackHeader, Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { Confirmation } from '@/components/Job';
import { KeyValue } from '@/components/ui';
import { leaveTypes } from '@/data/sample';

export default function LeaveSent() {
  const { type, first, last, days } = useLocalSearchParams<{ type: string; first: string; last: string; days: string }>();
  const label = leaveTypes.find((t) => t.id === type)?.title ?? 'Leave';
  const back = () => router.dismissTo('/leave');
  return (
    <Screen tabs header={<BackHeader subtitle="Leave" title="Request sent" onBack={back} />}>
      <Confirmation title="Request sent" text="Your manager will approve it in the dashboard. You’ll get a notification either way.">
        <KeyValue rows={[['Type', label], ['Dates', `${first} – ${last}`], ['Days', days ?? ''], ['Status', 'Waiting for approval']]} />
        <Button size="hero" onPress={back}>Back to leave</Button>
      </Confirmation>
    </Screen>
  );
}
