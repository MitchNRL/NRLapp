import {
  ArrowRight, Bell, Box, Calendar, Check, ChevronLeft, ChevronRight, ClipboardCheck, Clock, Disc3, FileText,
  Grid2x2, House, IdCard, LayoutGrid, LifeBuoy, MapPin, MessageSquare, Minus, Navigation, Phone, Plane, Plus,
  RefreshCw, Shield, Snowflake, Thermometer, AlertTriangle, AlertOctagon, AlertCircle, Truck, User, WifiOff, Wrench, X,
  Search, Layers, Delete, Camera, LogOut, Sun, ScanFace, Mail, CloudOff, Ban, Car, List, Signal, ShieldAlert,
  type LucideIcon,
} from 'lucide-react-native';
import { useTheme } from '@/theme';

/** The design system's icon names, mapped to Lucide (same geometry as the design files). */
const ICONS = {
  home: House, calendar: Calendar, truck: Truck, plane: Plane, grid: LayoutGrid,
  chevronRight: ChevronRight, chevronLeft: ChevronLeft, mapPin: MapPin, clock: Clock, check: Check,
  alert: AlertTriangle, alertCircle: AlertCircle, octagon: AlertOctagon, phone: Phone, plus: Plus, minus: Minus,
  wifiOff: WifiOff, navigation: Navigation, wrench: Wrench, tyre: Disc3, snowflake: Snowflake, lifeBuoy: LifeBuoy,
  pallet: Box, crate: Grid2x2, file: FileText, user: User, bell: Bell, shield: Shield, clipboard: ClipboardCheck,
  thermometer: Thermometer, x: X, sync: RefreshCw, idCard: IdCard, arrowRight: ArrowRight, message: MessageSquare,
  search: Search, layers: Layers, backspace: Delete, camera: Camera, logOut: LogOut, sun: Sun, scanFace: ScanFace,
  mail: Mail, cloudOff: CloudOff, ban: Ban, car: Car, list: List, signal: Signal, shieldAlert: ShieldAlert,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 22, color, strokeWidth = 1.75 }: { name: IconName; size?: number; color?: string; strokeWidth?: number }) {
  const { c } = useTheme();
  const Cmp = ICONS[name];
  return <Cmp size={size} color={color ?? c.ink} strokeWidth={strokeWidth} absoluteStrokeWidth={false} />;
}
