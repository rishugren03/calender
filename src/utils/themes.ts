import { Season, SeasonTheme } from '@/types';

export const SEASON_THEMES: Record<Season, SeasonTheme> = {
  winter: {
    accent: '#3B9AE1',
    accentLight: '#E3F2FD',
    accentDark: '#1565C0',
    heroGradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  spring: {
    accent: '#66BB6A',
    accentLight: '#E8F5E9',
    accentDark: '#2E7D32',
    heroGradient: 'linear-gradient(135deg, #a8e063 0%, #56ab2f 100%)',
  },
  summer: {
    accent: '#FFA726',
    accentLight: '#FFF3E0',
    accentDark: '#E65100',
    heroGradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  },
  autumn: {
    accent: '#EF6C00',
    accentLight: '#FBE9E7',
    accentDark: '#BF360C',
    heroGradient: 'linear-gradient(135deg, #f5af19 0%, #f12711 100%)',
  },
};

export function getSeasonForMonth(month: number): Season {
  if (month >= 2 && month <= 4) return 'spring';
  if (month >= 5 && month <= 7) return 'summer';
  if (month >= 8 && month <= 10) return 'autumn';
  return 'winter';
}

export const HERO_IMAGES: Record<Season, string> = {
  winter: '/hero_0.png',
  spring: '/hero_3.png',
  summer: '/hero_6.png',
  autumn: '/hero_9.png',
};

export const MONTH_HERO_IMAGES: Record<number, string> = {
  0: '/hero_0.png',
  1: '/hero_1.png',
  2: '/hero_2.png',
  3: '/hero_3.png',
  4: '/hero_4.png',
  5: '/hero_5.png',
  6: '/hero_6.png',
  7: '/hero_7.png',
  8: '/hero_8.png',
  9: '/hero_9.png',
  10: '/hero_10.png',
  11: '/hero_11.png',
};

export const NOTE_COLORS = [
  '#3B9AE1',
  '#66BB6A',
  '#FFA726',
  '#EF5350',
  '#AB47BC',
  '#26C6DA',
];
