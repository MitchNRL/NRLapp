import { useApp } from '@/store/app';
import { Screen } from '@/components/Chrome';
import { ListGroup, Note, Overline, RadioRow, SwitchRow } from '@/components/ui';

const RELOCK = [
  ['always', 'Every time the app opens', undefined],
  ['15m', '15 minutes away', 'Recommended'],
  ['1h', '1 hour away', undefined],
] as const;

/** Face ID is a setting on the phone only (expo-local-authentication + expo-secure-store), never stored in Supabase. */
export default function FaceIdSettings() {
  const settings = useApp((s) => s.settings);
  const update = useApp((s) => s.updateSettings);
  return (
    <Screen title="Face ID" subtitle="Settings">
      <ListGroup>
        <SwitchRow first title="Unlock with Face ID" detail="Or your fingerprint on Android" value={settings.faceId} onChange={(v) => update({ faceId: v })} />
      </ListGroup>
      {settings.faceId ? (
        <>
          <Overline>Ask again after</Overline>
          <ListGroup>
            {RELOCK.map(([id, title, detail], i) => (
              <RadioRow key={id} first={i === 0} title={title} detail={detail} selected={settings.relock === id} onSelect={() => update({ relock: id })} />
            ))}
          </ListGroup>
        </>
      ) : null}
      <Note>The SOS button never waits for Face ID. If Face ID fails, you can sign in with your password.</Note>
    </Screen>
  );
}
