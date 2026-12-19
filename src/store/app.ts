import { create } from 'zustand';
import { leaveHistory, run214, type LeaveRequest, type LeaveType, type SosCategory } from '@/data/sample';

/**
 * App state for the first build. Everything lives in memory and resets when the
 * app restarts. The Supabase version keeps the same shape: each action becomes
 * a row in the local outbox (expo-sqlite) and syncs when there is signal.
 */

export type StopState = 'done' | 'current' | 'upcoming';
export type Stop = {
  seq: number;
  customer: string;
  address: string;
  window: string;
  note?: string;
  arrivedAt?: string;
  completedAt?: string;
  crates: number;
  pallets: number;
};
export type ShiftStatus = 'pre' | 'on' | 'done';
export type ThemeSetting = 'auto' | 'dark' | 'daylight';

export const hhmm = (d = new Date()) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

type AppState = {
  signedIn: boolean;
  seenWelcome: boolean;
  locationExplained: boolean;
  /** Demo switch: pretend the phone has no mobile data. */
  online: boolean;
  /** Actions saved on the phone and not yet sent. */
  outbox: number;

  shift: { status: ShiftStatus; clockOnAt?: Date; clockOffAt?: Date };
  /** Demo switch: today is a rest day (Home shows the next shift). */
  restDay: boolean;
  /** Prime movers and trailers ticked at clock off. Empty until the driver enters them. */
  vehicles: { primeMovers: string[]; trailers: string[] };
  stops: Stop[];
  /** Index into stops of the stop the driver is at or heading to. */
  current: number;

  leave: LeaveRequest[];
  sos: { category?: SosCategory; sentAt?: string; viaText?: boolean };
  settings: {
    theme: ThemeSetting;
    notify: { roster: boolean; leave: boolean; news: boolean; licences: boolean };
    faceId: boolean;
    relock: 'always' | '15m' | '1h';
  };

  signIn: () => void;
  signOut: () => void;
  finishWelcome: () => void;
  explainLocation: () => void;
  setOnline: (online: boolean) => void;
  setRestDay: (v: boolean) => void;
  setVehicles: (patch: Partial<AppState['vehicles']>) => void;
  clockOn: () => void;
  arrive: () => void;
  completeStop: (crates: number, pallets: number) => void;
  clockOff: () => void;
  requestLeave: (type: LeaveType, first: string, last: string, days: number) => void;
  sendSos: (category: SosCategory, viaText?: boolean) => void;
  updateSettings: (patch: Partial<AppState['settings']>) => void;
  resetDemo: () => void;
};

const freshStops = (): Stop[] => run214.map((s) => ({ ...s, crates: 0, pallets: 0 }));
const LEAVE_LABEL: Record<LeaveType, string> = { annual: 'Annual leave', personal: 'Personal / sick', unpaid: 'Unpaid leave' };

/** Records an action: sent at once when online, kept in the outbox when not. */
const record = (s: AppState) => (s.online ? {} : { outbox: s.outbox + 1 });

export const useApp = create<AppState>()((set) => ({
  signedIn: false,
  seenWelcome: false,
  locationExplained: false,
  online: true,
  outbox: 0,
  shift: { status: 'pre' },
  restDay: false,
  vehicles: { primeMovers: [], trailers: [] },
  stops: freshStops(),
  current: 0,
  leave: [{ id: 'l0', dates: 'Mon 11 – Fri 15 Jan', detail: 'Annual leave · 5 days', status: 'pending' }, ...leaveHistory],
  sos: {},
  settings: { theme: 'auto', notify: { roster: true, leave: true, news: true, licences: true }, faceId: true, relock: '15m' },

  signIn: () => set({ signedIn: true }),
  signOut: () => set({ signedIn: false }),
  finishWelcome: () => set({ seenWelcome: true }),
  explainLocation: () => set({ locationExplained: true }),
  setOnline: (online) => set((s) => ({ online, outbox: online ? 0 : s.outbox })),
  setRestDay: (restDay) => set({ restDay }),
  setVehicles: (patch) => set((s) => ({ vehicles: { ...s.vehicles, ...patch } })),

  clockOn: () => set((s) => ({ shift: { status: 'on', clockOnAt: new Date() }, ...record(s) })),
  arrive: () =>
    set((s) => ({
      stops: s.stops.map((st, i) => (i === s.current ? { ...st, arrivedAt: hhmm() } : st)),
      ...record(s),
    })),
  completeStop: (crates, pallets) =>
    set((s) => ({
      stops: s.stops.map((st, i) => (i === s.current ? { ...st, crates, pallets, completedAt: hhmm() } : st)),
      current: Math.min(s.current + 1, s.stops.length),
      ...record(s),
    })),
  clockOff: () => set((s) => ({ shift: { ...s.shift, status: 'done', clockOffAt: new Date() }, ...record(s) })),

  requestLeave: (type, first, last, days) =>
    set((s) => ({
      leave: [
        { id: `l${Date.now()}`, dates: first === last ? first : `${first} – ${last}`, detail: `${LEAVE_LABEL[type]} · ${days} ${days === 1 ? 'day' : 'days'}`, status: 'pending' },
        ...s.leave,
      ],
      ...record(s),
    })),
  sendSos: (category, viaText) => set({ sos: { category, sentAt: hhmm(), viaText } }),
  updateSettings: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),
  resetDemo: () => set({ shift: { status: 'pre' }, stops: freshStops(), current: 0, outbox: 0, online: true, sos: {}, vehicles: { primeMovers: [], trailers: [] }, restDay: false }),
}));

/** Derived: state of each stop for the cards. */
export function stopState(index: number, current: number): StopState {
  if (index < current) return 'done';
  if (index === current) return 'current';
  return 'upcoming';
}
