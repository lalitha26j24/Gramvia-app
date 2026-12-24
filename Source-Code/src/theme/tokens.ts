export type ThemeMode = 'light' | 'dark' | 'high-contrast';
export type TextSizeScale = 'small' | 'normal' | 'large' | 'xlarge';

export interface ThemePalette {
  mode: ThemeMode;
  primary: string;
  primaryDark: string;
  primarySoft: string;
  secondary: string;
  secondaryDark: string;
  secondarySoft: string;
  accent: string;
  accentSoft: string;
  background: string;
  surface: string;
  surfaceElevated: string;
  surfaceMuted: string;
  border: string;
  borderStrong: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  error: string;
  errorSoft: string;
  info: string;
  infoSoft: string;
  shadowColor: string;
  tabBarBg: string;
  tabBarBorder: string;
  statusBarStyle: 'light' | 'dark';
}

export const LIGHT_THEME: ThemePalette = {
  mode: 'light',
  primary: '#14532D',
  primaryDark: '#0D3B1F',
  primarySoft: '#E6F2EA',
  secondary: '#16325C',
  secondaryDark: '#0E213D',
  secondarySoft: '#E7EDF6',
  accent: '#B45309',
  accentSoft: '#FEF3C7',
  background: '#FAF9F5',
  surface: '#F2F1EC',
  surfaceElevated: '#FFFFFF',
  surfaceMuted: '#E8E6DF',
  border: '#D7D5CC',
  borderStrong: '#AEB3AA',
  textPrimary: '#132018',
  textSecondary: '#43534A',
  textMuted: '#637169',
  textInverse: '#FFFFFF',
  success: '#166534',
  successSoft: '#DCFCE7',
  warning: '#92400E',
  warningSoft: '#FEF3C7',
  error: '#991B1B',
  errorSoft: '#FEE2E2',
  info: '#1E40AF',
  infoSoft: '#DBEAFE',
  shadowColor: '#0E1F16',
  tabBarBg: '#FFFFFF',
  tabBarBorder: '#D7D5CC',
  statusBarStyle: 'dark',
};

export const DARK_THEME: ThemePalette = {
  mode: 'dark',
  primary: '#4ADE80',
  primaryDark: '#22C55E',
  primarySoft: '#132E1F',
  secondary: '#93C5FD',
  secondaryDark: '#60A5FA',
  secondarySoft: '#16253F',
  accent: '#FBBF24',
  accentSoft: '#35260B',
  background: '#0F1512',
  surface: '#17201B',
  surfaceElevated: '#1E2A23',
  surfaceMuted: '#25332B',
  border: '#2F4036',
  borderStrong: '#4A6153',
  textPrimary: '#F2F5F3',
  textSecondary: '#C2CEC7',
  textMuted: '#92A399',
  textInverse: '#0B120E',
  success: '#4ADE80',
  successSoft: '#132E1F',
  warning: '#FBBF24',
  warningSoft: '#332508',
  error: '#F87171',
  errorSoft: '#361616',
  info: '#93C5FD',
  infoSoft: '#162845',
  shadowColor: '#000000',
  tabBarBg: '#141C17',
  tabBarBorder: '#2F4036',
  statusBarStyle: 'light',
};

export const HIGH_CONTRAST_THEME: ThemePalette = {
  mode: 'high-contrast',
  primary: '#004D1A',
  primaryDark: '#003311',
  primarySoft: '#E0FFE8',
  secondary: '#001F5C',
  secondaryDark: '#00143D',
  secondarySoft: '#E3ECFF',
  accent: '#7A3800',
  accentSoft: '#FFF0C2',
  background: '#FFFFFF',
  surface: '#F4F4F4',
  surfaceElevated: '#FFFFFF',
  surfaceMuted: '#E5E5E5',
  border: '#000000',
  borderStrong: '#000000',
  textPrimary: '#000000',
  textSecondary: '#1A1A1A',
  textMuted: '#333333',
  textInverse: '#FFFFFF',
  success: '#004D1A',
  successSoft: '#D1FADF',
  warning: '#663300',
  warningSoft: '#FFE8A3',
  error: '#800000',
  errorSoft: '#FFD6D6',
  info: '#002B80',
  infoSoft: '#D6E4FF',
  shadowColor: '#000000',
  tabBarBg: '#FFFFFF',
  tabBarBorder: '#000000',
  statusBarStyle: 'dark',
};

export const THEMES: Record<ThemeMode, ThemePalette> = {
  light: LIGHT_THEME,
  dark: DARK_THEME,
  'high-contrast': HIGH_CONTRAST_THEME,
};

export const COLORS = LIGHT_THEME;

export const TEXT_SCALE_FACTORS: Record<TextSizeScale, number> = {
  small: 0.9,
  normal: 1.0,
  large: 1.14,
  xlarge: 1.28,
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const RADIUS = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

export const SHADOWS = {
  none: {
    shadowOpacity: 0,
    shadowRadius: 0,
    shadowOffset: { width: 0, height: 0 },
    elevation: 0,
  },
  card: {
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  elevated: {
    shadowOpacity: 0.14,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },
} as const;

export const TYPOGRAPHY = {
  display: { fontSize: 28, lineHeight: 36, fontWeight: '800' as const },
  title: { fontSize: 22, lineHeight: 29, fontWeight: '700' as const },
  heading: { fontSize: 17, lineHeight: 24, fontWeight: '700' as const },
  subheading: { fontSize: 15, lineHeight: 21, fontWeight: '600' as const },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' as const },
  bodyStrong: { fontSize: 15, lineHeight: 22, fontWeight: '600' as const },
  caption: { fontSize: 13, lineHeight: 19, fontWeight: '500' as const },
  micro: { fontSize: 11.5, lineHeight: 16, fontWeight: '700' as const },
} as const;
