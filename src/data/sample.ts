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
  date: 'Thursday 18 December',
  run: 'Run 214',
  truck: 'Truck 214',
  depot: 'Wetherill Park',
  start: '04:30',
  end: '13:30',
};

/** Run 214's fixed stop order. Sample customers. */
export const run214: StopTemplate[] = [
  { seq: 1, customer: 'Coles Kellyville', address: '90 Wrights Rd, Kellyville', window: '05:15' },
  { seq: 2, customer: 'Woolworths Rouse Hill', address: '10–14 Market Lane, Rouse Hill', window: '07:00–07:30', note: 'Dock 3, ring bell' },
  { seq: 3, customer: 'IGA Box Hill', address: '2 Terry Rd, Box Hill', window: '07:45' },
  { seq: 4, customer: 'Foodworks Riverstone', address: '38 Garfield Rd, Riverstone', window: '08:20' },
  { seq: 5, customer: '[Customer 5]', address: '[Address]', window: '08:50' },
  { seq: 6, customer: '[Customer 6]', address: '[Address]', window: '09:20' },
  { seq: 7, customer: '[Customer 7]', address: '[Address]', window: '09:50' },
  { seq: 8, customer: '[Customer 8]', address: '[Address]', window: '10:30' },
  { seq: 9, customer: '[Customer 9]', address: '[Address]', window: '11:10' },
  { seq: 10, customer: '[Customer 10]', address: '[Address]', window: '11:50' },
  { seq: 11, customer: '[Customer 11]', address: '[Address]', window: '12:30' },
];

export type RosterDay = { day: string; date: string; label: string; start?: string; end?: string; run?: string; changed?: string };
export const rosterWeek: { range: string; hours: string; days: RosterDay[] } = {
  range: '22 – 28 December',
  hours: '38 h rostered this week · updated yesterday 16:10',
  days: [
    { day: 'Mon', date: '22', label: 'Mon 22 Dec', start: '04:30', end: '13:30', run: 'Run 214', changed: 'Start moved from 05:00 to 04:30' },
    { day: 'Tue', date: '23', label: 'Tue 23 Dec', start: '04:30', end: '13:30', run: 'Run 214' },
    { day: 'Wed', date: '24', label: 'Wed 24 Dec', start: '05:00', end: '14:00', run: 'Run 208' },
    { day: 'Thu', date: '25', label: 'Thu 25 Dec' },
    { day: 'Fri', date: '26', label: 'Fri 26 Dec' },
    { day: 'Sat', date: '27', label: 'Sat 27 Dec', start: '04:30', end: '12:30', run: 'Run 214' },
  ],
};

export type LeaveType = 'annual' | 'personal' | 'unpaid';
export const leaveTypes: { id: LeaveType; title: string; detail: string; badge?: string }[] = [
  { id: 'annual', title: 'Annual leave', detail: '12.5 days available', badge: 'Most used' },
  { id: 'personal', title: 'Personal / sick leave', detail: '6 days available · certificate may be needed' },
  { id: 'unpaid', title: 'Unpaid leave', detail: 'Needs manager approval' },
];
export const leaveBalances = { annual: { days: 12.5, of: 20 }, personal: { days: 6, of: 10 } };

export type LeaveRequest = { id: string; dates: string; detail: string; status: 'pending' | 'approved' | 'declined' };
export const leaveHistory: LeaveRequest[] = [
  { id: 'l1', dates: 'Mon 5 – Wed 7 Jan', detail: 'Annual leave · 3 days', status: 'approved' },
  { id: 'l2', dates: 'Fri 28 Nov', detail: 'Personal / sick · 1 day', status: 'approved' },
  { id: 'l3', dates: 'Mon 3 Nov', detail: 'Annual leave · 1 day', status: 'declined' },
];

export const timesheetWeek = {
  range: '15 – 21 December',
  worked: '36h 21m',
  shifts: '4 of 5',
  days: [
    { day: 'Mon', date: '15', times: '04:28 – 13:41', hours: '9h 13m', status: 'approved' as const },
    { day: 'Tue', date: '16', times: '04:31 – 13:22', hours: '8h 51m', status: 'approved' as const },
    { day: 'Wed', date: '17', times: '04:26 – 13:30', hours: '9h 04m', status: 'approved' as const },
    { day: 'Thu', date: '18', times: '04:28 – 13:41', hours: '9h 13m', status: 'waiting' as const },
  ],
};

export const credentials = [
  { id: 'hr', name: 'Heavy Rigid (HR) licence', detail: 'Expires 1 Jan 2027 · in 14 days', status: 'renew' as const },
  { id: 'lf', name: 'Forklift licence (LF)', detail: 'Expires 14 Mar 2029', status: 'current' as const },
  { id: 'food', name: 'Food handling training', detail: 'Completed 3 Jun 2025', status: 'current' as const },
  { id: 'bfm', name: 'Fatigue management (BFM)', detail: 'Completed 20 Aug 2025 · refresher due Aug 2027', status: 'current' as const },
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
    { id: 'n1', icon: 'calendar' as const, title: 'Mon 22 Dec now starts at 04:30', detail: 'Your manager moved it from 05:00 · 16:10 yesterday' },
    { id: 'n2', icon: 'plane' as const, title: 'Leave approved: Mon 5 – Wed 7 Jan', detail: 'Annual leave · 3 days · Wed 10 Dec' },
  ],
  earlier: [
    { id: 'n3', icon: 'calendar' as const, title: 'Roster for 22–28 Dec is out', detail: '16:10 yesterday' },
    { id: 'n4', icon: 'bell' as const, title: 'Depot closed Thursday 25 December', detail: 'From the Wetherill Park depot · Mon 15 Dec' },
    { id: 'n5', icon: 'idCard' as const, title: 'Your HR licence expires on 1 January', detail: 'Upload the new one in Licences & tickets · Mon 15 Dec' },
  ],
};

export type SosCategory = 'injury' | 'mechanical' | 'tyre' | 'accident' | 'fridge' | 'general';
export const sosCategories: { id: Exclude<SosCategory, 'injury'>; label: string; icon: 'wrench' | 'tyre' | 'alert' | 'snowflake' | 'lifeBuoy' }[] = [
  { id: 'mechanical', label: 'Mechanical breakdown', icon: 'wrench' },
  { id: 'tyre', label: 'Tyre issue', icon: 'tyre' },
  { id: 'accident', label: 'Accident / incident', icon: 'alert' },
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
  { id: 'access', title: 'No access or site closed', icon: 'octagon' as const },
  { id: 'temp', title: 'Temperature problem', icon: 'thermometer' as const },
];
