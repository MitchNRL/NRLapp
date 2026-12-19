# NRL Driver

The iOS and Android app for National Refrigerated Logistics drivers and on-site mechanics. Built with Expo (SDK 58), Expo Router and TypeScript.

**Every screen works, on sample data, in the new look** (photo headers, pill buttons, floating glass tab bar), matching the *NRL Driver core screens* design. Nothing talks to Supabase yet. Sign in with any email and password.

## Run it on your phone

1. Install [Node.js](https://nodejs.org) (LTS) on your computer, and **Expo Go** on your phone from the App Store or Google Play.
2. In this folder:
   ```bash
   npm install
   npx expo start
   ```
3. Scan the QR code: with the Camera app on iPhone, or from inside Expo Go on Android. Your phone and computer need to be on the same Wi-Fi.

## Try these

- **A whole shift:** Hold to clock on → read the location screen → I've arrived → Record returns (tap the crate number to type it) → Complete stop (×11) → tick the prime movers and trailers you used → Hold to clock off.
- **SOS:** the SOS button in any header → hold for 2 seconds → pick what happened.
- **No signal:** More → *Pretend there's no signal*. Actions now wait in the outbox, and SOS falls back to a text message.
- **Daylight mode:** More → Display → Daylight (Auto follows the phone).
- **Rest day:** More → *Today is a rest day*.
- **Start again:** More → *Start the demo shift again*.

## Where things are

| Path | What |
| --- | --- |
| `src/app/` | Every screen. Each file is a route (Expo Router). |
| `src/app/(tabs)/` | The five tabs: Home, Roster, Job, Leave, More, each with its own stack. |
| `src/app/sos/` | The SOS flow, shown full screen over everything. |
| `src/components/` | The design system's components in React Native: photo header, pill buttons, hold-to-confirm, keypad and stepper, fleet picker, glass tab bar, SOS frame. |
| `src/theme/` | Colours, type, spacing and sizes from the NRL Driver design system. `colors.ts` is generated from its `tokens.json`. |
| `src/store/app.ts` | App state (zustand): the shift, stops, returns, leave, SOS, settings, outbox. |
| `src/data/sample.ts` | All sample data, including the fleet list. Values in `[brackets]` are placeholders, including the SOS phone numbers. |
| `assets/images/` | The two NRL truck photos for the photo headers, and the colour logo for sign in. |

## Design rules kept in code

- **Dark by default, daylight for full sun.** Sign in and SOS are always dark. The colour logo appears on sign in only.
- **Real photos, not art:** the sunrise and blue-hour NRL trucks fade into near-black; text on them is always white.
- **One pill primary button per screen:** white in Dark and on photos, near-black in Daylight. No light outlines around dark buttons.
- **Hold, don't tap,** for anything that writes a timestamped record: clock on, clock off, SOS (2 seconds).
- **Counts are typed, not tapped:** tap the crate number for a big keypad (returns can pass 1,000); +10 / +50 / +100 chips; up to 9999.
- **Vehicles at clock off only:** prime movers and trailers start empty and are ticked at the end of the shift; clock off is locked until there's one of each.
- **Big targets:** 48 px minimum, 52–56 px for buttons and steppers, 62 px keypad keys.
- **SOS never waits:** not for Face ID, not for signal (text message fallback). "Call 000" stays at the bottom until the alert is sent.
- **The 14° lean** of the logo shows in the progress segments and stop numbers.

## Next build steps

These follow the *NRL Driver app: Supabase technical spec*.

1. **Supabase:** check the dashboard's existing tables, add the new ones with row-level security, Supabase Auth sign-in with the `role` claim.
2. **The shift for real:** expo-sqlite outbox, `start_shift()`, expo-location background updates with expo-task-manager.
3. **SOS:** the `sos-send` Edge Function, an SMS provider, expo-sms fallback, the dashboard alert.
4. **Roster, leave, push:** read the roster, write leave requests, expo-notifications with `push-send`; leave balances from HR3.
5. **Release:** EAS Build, the Google Play background-location declaration, App Store review.

Code comments in the screens (for example `Build step 3:` and `expo-notifications:`) mark where each real piece plugs in.

Background location, Face ID and push need a development build (`eas build --profile development`) rather than Expo Go.

## Checks

```bash
npm run typecheck
npx expo export --platform ios   # bundles the app the way a phone loads it
npx expo export --platform web   # the build used to check the screens against the design
```
