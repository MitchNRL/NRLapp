/**
 * Sample data for the first build. Every value here is a placeholder that the
 * Supabase version replaces (see the NRL Driver technical spec).
 */

export type StopTemplate = {
  seq: number;
  customer: string;
  address: string;
  window: string;
  note?: string;
};

export const driver = {
  firstName: 'Dave',
  role: 'Driver',
  depot: 'Wetherill Park',
  email: 'dave@nrlogistics.com.au',
  mobile: '0400 000 000',
};

export const todayShift = {
  date: 'Friday 18 December',
  dateShort: 'Fri 18 Dec',
  run: 'Run 214',
  depot: 'Wetherill Park',
  start: '04:30',
  end: '13:30',
};

/** The next rostered shift, shown on a rest day and after clock-off. */
export const nextShift = { label: 'Mon 21 Dec', start: '04:30', end: '13:30', run: 'Run 214', changed: true };

/** Run 214's fixed stop order. Sample customers. */
export const run214: StopTemplate[] = [
  { seq: 1, customer: 'Coles Kellyville', address: 'Kellyville', window: '05:15' },
  { seq: 2, customer: 'IGA Box Hill', address: 'Box Hill', window: '05:50' },
  { seq: 3, customer: 'Foodworks Riverstone', address: 'Riverstone', window: '06:20' },
  { seq: 4, customer: 'Coles Schofields', address: 'Schofields', window: '06:40' },
  { seq: 5, customer: 'Woolworths Rouse Hill', address: 'Rouse Hill', window: '07:00 – 07:30', note: 'Dock 3, ring bell' },
  { seq: 6, customer: 'Harris Farm Castle Hill', address: 'Castle Hill', window: '07:55' },
  { seq: 7, customer: 'IGA Kellyville Ridge', address: 'Kellyville Ridge', window: '08:30' },
  { seq: 8, customer: 'Woolworths Marsden Park', address: 'Marsden Park', window: '09:10' },
  { seq: 9, customer: 'Coles Riverstone', address: 'Riverstone', window: '09:50' },
  { seq: 10, customer: 'Foodworks Vineyard', address: 'Vineyard', window: '10:40' },
  { seq: 11, customer: 'IGA Windsor', address: 'Windsor', window: '11:30' },
];

/** The fleet, from the dashboard. Picked at clock off; nobody knows their truck before the day. */
export type Vehicle = { id: string; rego: string; model: string };
export const primeMovers: Vehicle[] = [
  { id: '214', rego: 'XN 21 AB', model: 'Volvo FH 540' },
  { id: '208', rego: 'XN 08 KL', model: 'Kenworth T610' },
  { id: '219', rego: 'XO 19 FR', model: 'Volvo FH 540' },
  { id: '231', rego: 'YB 31 NR', model: 'Scania R 620' },
];
export const trailers: Vehicle[] = [
  { id: 'T512', rego: 'Z 512 TR', model: 'Fridge · 22 pallets' },
  { id: 'T518', rego: 'Z 518 TR', model: 'Fridge · 22 pallets' },
  { id: 'T604', rego: 'Z 604 BD', model: 'Fridge · B-double lead' },
  { id: 'T605', rego: 'Z 605 BD', model: 'Fridge · B-double rear' },
  { id: 'T433', rego: 'Z 433 DV', model: 'Dry van · 22 pallets' },
];

export type RosterDay = { day: string; date: string; time?: string; run?: string; hours?: string; changed?: string; off?: string; holiday?: boolean };
export type RosterWeek = { label: string; range: string; hours: string; days: RosterDay[] };
export const rosterUpdated = 'Updated yesterday 16:10';
export const rosterWeeks: RosterWeek[] = [
  { label: 'This week', range: 'Mon 21 – Sun 27 Dec', hours: '38 h rostered', days: [
    { day: 'Mon', date: '21', time: '04:30 – 13:30', run: 'Run 214 · Wetherill Park', hours: '9 h', changed: 'Start moved from 05:00 to 04:30' },
    { day: 'Tue', date: '22', time: '04:30 – 13:30', run: 'Run 214 · Wetherill Park', hours: '9 h' },
    { day: 'Wed', date: '23', time: '05:00 – 14:00', run: 'Run 208 · Wetherill Park', hours: '9 h' },
    { day: 'Thu', date: '24', time: '04:00 – 15:00', run: 'Run 214 · Christmas Eve', hours: '11 h' },
    { day: 'Fri', date: '25', off: 'Christmas Day', holiday: true },
    { day: 'Sat', date: '26', off: 'Boxing Day', holiday: true },
    { day: 'Sun', date: '27', off: 'Rest day' },
  ] },
  { label: 'Next week', range: 'Mon 28 Dec – Sun 3 Jan', hours: '35 h rostered', days: [
    { day: 'Mon', date: '28', off: 'Boxing Day, extra day', holiday: true },
    { day: 'Tue', date: '29', time: '04:30 – 13:30', run: 'Run 214 · Wetherill Park', hours: '9 h' },
    { day: 'Wed', date: '30', time: '04:30 – 13:30', run: 'Run 214 · Wetherill Park', hours: '9 h' },
    { day: 'Thu', date: '31', time: '04:30 – 12:30', run: 'Run 214 · New Year’s Eve', hours: '8 h' },
    { day: 'Fri', date: '1', off: 'New Year’s Day', holiday: true },
    { day: 'Sat', date: '2', time: '04:30 – 13:30', run: 'Run 214 · Wetherill Park', hours: '9 h' },
    { day: 'Sun', date: '3', off: 'Rest day' },
  ] },
];

export type LeaveType = 'annual' | 'personal' | 'unpaid';
export const leaveTypes: { id: LeaveType; title: string; detail: string; badge?: string }[] = [
  { id: 'annual', title: 'Annual leave', detail: '12.5 days available', badge: 'Most used' },
  { id: 'personal', title: 'Personal / sick leave', detail: '6 days available · certificate may be needed' },
  { id: 'unpaid', title: 'Unpaid leave', detail: 'Needs manager approval' },
];
export const leaveBalances = { annual: { days: 12.5, of: 20 }, personal: { days: 6, of: 10 } };

export type LeaveRequest = { id: string; dates: string; detail: string; status: 'pending' | 'approved' | 'declined' };
export const leaveHistory: LeaveRequest[] = [
  { id: 'l1', dates: 'Mon 4 – Wed 6 Jan', detail: 'Annual leave · 3 days', status: 'approved' },
  { id: 'l2', dates: 'Fri 27 Nov', detail: 'Personal / sick · 1 day', status: 'approved' },
];
export const leaveBalancesUpdated = 'From HR3 · today 06:00';
/** January 2027 starts on a Friday; 26 January is Australia Day. */
export const leaveCalendar = { month: 'January 2027', firstWeekday: 4, days: 31, holidays: [1, 26] };

export const timesheetWeek = {
  range: 'Mon 15 – Sun 21 Dec',
  worked: '36h 21m',
  shifts: '4 of 5',
  days: [
    { day: 'Mon', date: '15', times: '04:28 – 13:41', hours: '9 h 13 m · Run 214', vehicles: 'Truck 219 · T512', status: 'approved' as const },
    { day: 'Tue', date: '16', times: '04:31 – 13:22', hours: '8 h 51 m · Run 214', vehicles: 'Truck 219 + 231 · T604 + T605', status: 'approved' as const },
    { day: 'Wed', date: '17', times: '04:26 – 13:30', hours: '9 h 04 m · Run 208', vehicles: 'Truck 208 · T518', status: 'approved' as const },
    { day: 'Thu', date: '18', times: '04:28 – 13:41', hours: '9 h 13 m · Run 214', vehicles: 'Truck 214 · T512', status: 'waiting' as const },
  ],
};

export const credentials = [
  { id: 'hr', name: 'Heavy Rigid (HR) licence', detail: 'Expires Fri 1 Jan 2027 · in 13 days', status: 'renew' as const },
  { id: 'lf', name: 'Forklift licence (LF)', detail: 'Expires 14 Mar 2029', status: 'current' as const },
  { id: 'food', name: 'Food handling training', detail: 'Completed 3 Jun 2025', status: 'current' as const },
  { id: 'bfm', name: 'Fatigue management (BFM)', detail: 'Refresher due Aug 2027', status: 'current' as const },
];

export const contacts = [
  { id: 'dispatch', title: '24/7 dispatch', detail: 'Any time, any problem', phone: '[24/7 number]' },
  { id: 'fleet', title: 'Fleet manager', detail: 'Trucks, faults and breakdowns', phone: '[Fleet manager mobile]' },
  { id: 'depot', title: 'Wetherill Park depot', detail: 'Address, gate hours, phone', phone: '[Depot phone]' },
];

export const documents = [
  { id: 'handbook', title: 'Driver handbook', detail: 'Updated Oct 2026', icon: 'file' as const },
  { id: 'cold', title: 'Cold chain procedures', detail: 'Temperatures and what to do', icon: 'snowflake' as const },
  { id: 'fatigue', title: 'Fatigue management', detail: 'Work and rest hours', icon: 'clipboard' as const },
  { id: 'cor', title: 'Chain of responsibility', detail: 'Your duties under the HVNL', icon: 'shield' as const },
];

export const notifications = {
  fresh: [
    { id: 'n1', icon: 'calendar' as const, title: 'Mon 21 Dec now starts at 04:30', detail: 'Your manager moved it from 05:00 · 16:10 yesterday' },
    { id: 'n2', icon: 'plane' as const, title: 'Leave approved: Mon 4 – Wed 6 Jan', detail: 'Annual leave · 3 days · Wed 10 Dec' },
  ],
  earlier: [
    { id: 'n3', icon: 'calendar' as const, title: 'Roster for 21–27 Dec is out', detail: '16:10 yesterday' },
    { id: 'n4', icon: 'bell' as const, title: 'Depot closed Fri 25 and Sat 26 Dec', detail: 'From the Wetherill Park depot · Mon 15 Dec' },
    { id: 'n5', icon: 'idCard' as const, title: 'Your HR licence expires on 1 January', detail: 'Upload the new one in Licences and tickets · Mon 15 Dec' },
  ],
};

export type SosCategory = 'injury' | 'mechanical' | 'tyre' | 'accident' | 'fridge' | 'general';
export const sosCategories: { id: Exclude<SosCategory, 'injury'>; label: string; icon: 'wrench' | 'tyre' | 'car' | 'snowflake' | 'lifeBuoy' }[] = [
  { id: 'mechanical', label: 'Mechanical breakdown', icon: 'wrench' },
  { id: 'tyre', label: 'Tyre issue', icon: 'tyre' },
  { id: 'accident', label: 'Accident / incident', icon: 'car' },
  { id: 'fridge', label: 'Fridge unit failure', icon: 'snowflake' },
  { id: 'general', label: 'General assistance', icon: 'lifeBuoy' },
];
export const sosLabel: Record<SosCategory, string> = {
  injury: 'Someone is hurt',
  mechanical: 'Mechanical breakdown',
  tyre: 'Tyre issue',
  accident: 'Accident / incident',
  fridge: 'Fridge unit failure',
  general: 'General assistance',
};

export const issueTypes = [
  { id: 'damaged', title: 'Damaged stock', icon: 'crate' as const },
  { id: 'short', title: 'Short or wrong delivery', icon: 'clipboard' as const },
  { id: 'access', title: 'No access or site closed', icon: 'ban' as const },
  { id: 'temp', title: 'Temperature problem', icon: 'thermometer' as const },
];
