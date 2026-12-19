import { View } from 'react-native';
import { router } from 'expo-router';
import { fonts, onPhoto, space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { PhotoHeader, PhotoScreen, SosPill } from '@/components/Chrome';
import { Button } from '@/components/Buttons';
import { ListGroup, ListRow, Note, Overline, StatusBadge, SwitchRow, Text } from '@/components/ui';
import { driver, timesheetWeek } from '@/data/sample';

const THEME_LABEL = { auto: 'Auto', dark: 'Dark', daylight: 'Daylight' } as const;

export default function More() {
  const { c } = useTheme();
  const settings = useApp((s) => s.settings);
  const online = useApp((s) => s.online);
  const restDay = useApp((s) => s.restDay);
  const setOnline = useApp((s) => s.setOnline);
  const setRestDay = useApp((s) => s.setRestDay);
  const resetDemo = useApp((s) => s.resetDemo);
  const signOut = useApp((s) => s.signOut);
  return (
    <PhotoScreen gap={space[2]} header={
      <PhotoHeader photo="sunrise" height={250} imageTop={-150} top={<View style={{ alignItems: 'flex-end', paddingHorizontal: space[5], paddingTop: space[2] }}><SosPill /></View>}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <View style={{ width: 60, height: 60, borderRadius: 30, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' }}>
            <Text color={onPhoto.ink} style={{ fontFamily: fonts.display, fontSize: 26 }}>{driver.firstName[0]}</Text>
          </View>
          <View>
            <Text variant="heading" color={onPhoto.ink} style={{ fontSize: 28, lineHeight: 34 }}>{driver.firstName}</Text>
            <Text variant="body" color={onPhoto.over}>{driver.role} · {driver.depot}</Text>
          </View>
        </View>
      </PhotoHeader>
    }>
      <Overline>You</Overline>
      <ListGroup>
        <ListRow first icon="user" title="My profile" detail="Mobile, emergency contact" onPress={() => router.push('/more/profile')} />
        <ListRow icon="clock" title="Timesheets" detail={`This week so far: ${timesheetWeek.worked}`} onPress={() => router.push('/more/timesheets')} />
        <ListRow icon="idCard" title="Licences and tickets" detail="HR licence expires in 13 days" right={<StatusBadge tone="warning">Renew</StatusBadge>} onPress={() => router.push('/more/licences')} />
        <ListRow icon="file" title="Documents and contacts" detail="Policies, 24/7 dispatch, depot" onPress={() => router.push('/more/documents')} />
      </ListGroup>
      <Overline>Settings</Overline>
      <ListGroup>
        <ListRow first icon="bell" title="Notifications" detail="Roster, leave, announcements" onPress={() => router.push('/more/notifications')} />
        <ListRow icon="sun" title="Display" detail={THEME_LABEL[settings.theme]} onPress={() => router.push('/more/display')} />
        <ListRow icon="scanFace" title="Unlock with Face ID" detail={settings.faceId ? 'On' : 'Off'} onPress={() => router.push('/more/face-id')} />
      </ListGroup>
      <Overline>Demo (sample build only)</Overline>
      <ListGroup>
        <SwitchRow first title="Pretend there’s no signal" detail="See offline saving and the SOS text fallback" value={!online} onChange={(v) => setOnline(!v)} />
        <SwitchRow title="Today is a rest day" detail="See Home on a day off" value={restDay} onChange={setRestDay} />
      </ListGroup>
      <Button variant="secondary" icon="sync" onPress={() => { resetDemo(); router.navigate('/'); }}>Start the demo shift again</Button>
      <Button variant="secondary" icon="logOut" onPress={signOut} style={{ marginTop: space[2] }}>Sign out</Button>
      <Note center>NRL Driver · sample build</Note>
      <View style={{ height: 1, backgroundColor: c.bg }} />
    </PhotoScreen>
  );
}
