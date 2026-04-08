export interface DayInfo {
  date: Date;
  day: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isWeekend: boolean;
  holiday?: string;
}

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface Note {
  id: string;
  dateKey: string;
  text: string;
  createdAt: string;
  color: string;
}

export type SelectionState = 'idle' | 'start-selected' | 'range-complete';

export type Season = 'winter' | 'spring' | 'summer' | 'autumn';

export interface SeasonTheme {
  accent: string;
  accentLight: string;
  accentDark: string;
  heroGradient: string;
}

export type ThemeMode = 'light' | 'dark';
