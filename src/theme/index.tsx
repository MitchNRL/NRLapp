import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useColorScheme, type TextStyle } from 'react-native';
import { colors, type Palette, type ThemeName } from './colors';
import { useApp } from '@/store/app';

export { colors };
export type { Palette, ThemeName };

/** Font family names as loaded in the root layout (expo-google-fonts). */
export const fonts = {
  display: 'Saira_600SemiBold',
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

/** Type scale from the design system (tokens.json → type). */
export const type = {
  hero: { fontFamily: fonts.display, fontSize: 72, lineHeight: 76, fontVariant: ['tabular-nums'] },
  heading: { fontFamily: fonts.bold, fontSize: 34, lineHeight: 40, letterSpacing: -1 },
  section: { fontFamily: fonts.bold, fontSize: 22, lineHeight: 28, letterSpacing: -0.4 },
  displayXl: { fontFamily: fonts.display, fontSize: 48, lineHeight: 52, letterSpacing: -0.5, fontVariant: ['tabular-nums'] },
  displayLg: { fontFamily: fonts.display, fontSize: 34, lineHeight: 40 },
  displayMd: { fontFamily: fonts.display, fontSize: 24, lineHeight: 30 },
  title: { fontFamily: fonts.semibold, fontSize: 20, lineHeight: 26 },
  bodyLg: { fontFamily: fonts.regular, fontSize: 17, lineHeight: 25 },
  body: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 22 },
  label: { fontFamily: fonts.semibold, fontSize: 15, lineHeight: 20 },
  caption: { fontFamily: fonts.regular, fontSize: 13, lineHeight: 18 },
  overline: { fontFamily: fonts.semibold, fontSize: 12, lineHeight: 16, letterSpacing: 1.2, textTransform: 'uppercase' },
} satisfies Record<string, TextStyle>;
export type TypeName = keyof typeof type;

export const space = { 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48, 16: 64 } as const;
export const radius = { sm: 8, md: 12, lg: 18, card: 24, xl: 28, pill: 999 } as const;
/** Touch targets: drivers use the app one-handed, with gloves, on a mounted phone. */
export const size = { hitMin: 48, hitPrimary: 56, hitHero: 64, iconMd: 22, navHeight: 72 } as const;

type ThemeValue = { name: ThemeName; c: Palette };
const ThemeContext = createContext<ThemeValue>({ name: 'dark', c: colors.dark });

/** Applies the driver's Display setting: Auto follows the phone, or Dark / Daylight. */
export function ThemeProvider({ children, force }: { children: ReactNode; force?: ThemeName }) {
  const setting = useApp((s) => s.settings.theme);
  const system = useColorScheme();
  const name: ThemeName = force ?? (setting === 'auto' ? (system === 'light' ? 'daylight' : 'dark') : setting);
  const value = useMemo(() => ({ name, c: colors[name] }), [name]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}

/** Card shadow, approximated for native from the design system's shadow-card. */
export function cardShadow(name: ThemeName) {
  return name === 'dark'
    ? {}
    : { shadowColor: '#09101C', shadowOpacity: 0.07, shadowRadius: 14, shadowOffset: { width: 0, height: 10 }, elevation: 2 };
}
/** shadow-primary: lifts the pill primary button off photos and cards. */
export const primaryShadow = { shadowColor: '#000', shadowOpacity: 0.28, shadowRadius: 12, shadowOffset: { width: 0, height: 8 }, elevation: 6 } as const;
/** shadow-raised: the floating tab bar and sheets. */
export const raisedShadow = { shadowColor: '#000', shadowOpacity: 0.28, shadowRadius: 16, shadowOffset: { width: 0, height: 12 }, elevation: 12 } as const;
/** Kept for older call sites; the new look lifts the primary button with primaryShadow instead. */
export function accentShadow(_c?: Palette) { return primaryShadow; }
/** What sits on a photo is always white, whatever the theme. */
export const onPhoto = { ink: '#FFFFFF', muted: 'rgba(255,255,255,0.8)', over: 'rgba(255,255,255,0.78)', glass: 'rgba(255,255,255,0.16)', live: '#3DDC97' } as const;
