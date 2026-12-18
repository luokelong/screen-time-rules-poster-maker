export type PaperSize = 'letter' | 'a4';

export interface PaperConfig {
  id: PaperSize;
  shortLabel: string;
  label: string;
  widthPt: number;
  heightPt: number;
  marginPt: number;
}

export type ThemeId =
  | 'ink-saver'
  | 'playful-color'
  | 'arcade-cool'
  | 'warm-morandi';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  isPro: boolean;
  swatchClasses: [string, string, string];
}

export type HabitIconId =
  | 'bed'
  | 'shirt'
  | 'teeth'
  | 'breakfast'
  | 'lightbulb'
  | 'book'
  | 'broom'
  | 'pencil'
  | 'water'
  | 'sun'
  | 'music'
  | 'heart'
  | 'none';

export interface HabitItem {
  id: string;
  label: string;
  icon: HabitIconId;
}

export type StarCount = 3 | 5 | 7;

export interface ScreenTimeFormState extends Record<string, unknown> {
  headline: string;
  subheadline: string;
  childName: string;
  checklistHeading: string;
  habits: HabitItem[];
  timeGateQuestion: string;
  yesLabel: string;
  noLabel: string;
  showFlowArrows: boolean;
  screenTimeRule: string;
  bonusHeading: string;
  bonusSubrule: string;
  bonusActivities: string[];
  goalLabel: string;
  goalText: string;
  starCount: StarCount;
  paperSize: PaperSize;
  themeId: ThemeId;
}

export type HostTier = 'free' | 'pro';

export interface HostContext {
  tier: HostTier;
  remainingQuota: number;
}

export interface ExportMeta {
  pageSize: PaperSize;
  widthPt: number;
  heightPt: number;
  filename: string;
  isProTheme: boolean;
  requestId?: string;
}

export interface ExportPayload extends ExportMeta {
  requestId: string;
  svgs: string[];
}

export type ExportMode = 'ios' | 'android' | 'iframe' | 'standalone';

export interface ExportResult {
  mode: ExportMode;
  requestId: string;
  pageCount: number;
  totalBytes: number;
  payload: ExportPayload;
}

export type ExportCompleteStatus = 'success' | 'error' | 'cancelled';

export interface ExportCompleteEvent {
  requestId?: string;
  status: ExportCompleteStatus;
  message?: string;
}

export interface ToastNotice {
  id: number;
  title: string;
  detail: string;
  tone: 'success' | 'info' | 'error';
}
