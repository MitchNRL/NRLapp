import { View } from 'react-native';
import { radius, space, useTheme } from '@/theme';
import { useApp } from '@/store/app';
import { BackHeader, Screen } from '@/components/Chrome';
import { Icon } from '@/components/Icon';
import { ListGroup, Note, SwitchRow, Text } from '@/components/ui';

const ROWS = [
  ['roster', 'Roster changes', 'When your shifts are published or changed'],
  ['leave', 'Leave decisions', 'When a request is approved or declined'],
  ['news', 'Depot announcements', 'Closures, safety notices, news'],
  ['licences', 'Licence reminders', '30 and 7 days before something expires'],
] as const;

export default function NotificationSettings() {
  const { c } = useTheme();
  const notify = useApp((s) => s.settings.notify);
  const update = useApp((s) => s.updateSettings);
  return (
    <Screen tabs header={<BackHeader subtitle="Settings" title="Notifications" />}>
      <ListGroup>
        {ROWS.map(([key, title, detail], i) => (
          <SwitchRow key={key} first={i === 0} title={title} detail={detail} value={notify[key]} onChange={(v) => update({ notify: { ...notify, [key]: v } })} />
        ))}
      </ListGroup>
      <View style={{ flexDirection: 'row', gap: space[3], borderRadius: radius.md, backgroundColor: c.surface2, padding: space[4] }}>
        <Icon name="shield" size={22} color={c.danger} />
        <Text variant="body" style={{ flex: 1 }}>SOS updates and safety messages from dispatch always come through, even with these off.</Text>
      </View>
      <Note>If nothing arrives at all, check that notifications are allowed for NRL Driver in your phone’s Settings.</Note>
    </Screen>
  );
}
