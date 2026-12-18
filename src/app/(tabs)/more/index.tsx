import { router } from 'expo-router';
import { useApp } from '@/store/app';
import { AppHeader, Screen } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { ListGroup, ListRow, Note, Overline, SwitchRow } from '@/components/ui';
import { driver, timesheetWeek } from '@/data/sample';

const THEME_LABEL = { auto: 'Auto', dark: 'Dark', daylight: 'Daylight' } as const;

export default function More() {
  const settings = useApp((s) => s.settings);
  const online = useApp((s) => s.online);
  const setOnline = useApp((s) => s.setOnline);
  const resetDemo = useApp((s) => s.resetDemo);
  const signOut = useApp((s) => s.signOut);
  return (
    <Screen tabs header={<AppHeader subtitle={driver.firstName} title="More" />}>
      <ListGroup>
        <ListRow icon="user" title="My profile" detail="Contact details, emergency contact" onPress={() => router.push('/more/profile')} />
        <ListRow icon="clock" title="Timesheets" detail={`This week so far: ${timesheetWeek.worked}`} onPress={() => router.push('/more/timesheets')} />
        <ListRow icon="idCard" title="Licences & tickets" detail="HR licence expires in 14 days" onPress={() => router.push('/more/licences')} />
        <ListRow icon="file" title="Documents & contacts" detail="Policies, 24/7 dispatch, depots" onPress={() => router.push('/more/documents')} />
      </ListGroup>
      <Overline>Settings</Overline>
      <ListGroup>
        <ListRow icon="bell" title="Notifications" detail="Roster, leave, announcements" onPress={() => router.push('/more/notifications')} />
        <ListRow icon="grid" title="Display" detail={THEME_LABEL[settings.theme]} onPress={() => router.push('/more/display')} />
        <ListRow icon="shield" title="Unlock with Face ID" detail={settings.faceId ? 'On' : 'Off'} onPress={() => router.push('/more/face-id')} />
      </ListGroup>
      <Overline>Demo (sample build only)</Overline>
      <ListGroup>
        <SwitchRow first title="Pretend there’s no signal" detail="See offline saving and the SOS text fallback" value={!online} onChange={(v) => setOnline(!v)} />
      </ListGroup>
      <Button variant="secondary" icon="sync" onPress={() => { resetDemo(); router.navigate('/'); }}>Start the demo shift again</Button>
      <Button variant="ghost" onPress={signOut}>Sign out</Button>
      <Note center>NRL Driver · sample build</Note>
    </Screen>
  );
}
