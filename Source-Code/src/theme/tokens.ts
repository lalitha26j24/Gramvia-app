export const COLORS = {
  primary: '#1B5E3A',
  primaryDark: '#124228',
  primarySoft: '#E7F3EC',
  accent: '#C97A1A',
  accentSoft: '#FDF2E4',
  background: '#F6F8F6',
  surface: '#FFFFFF',
  surfaceMuted: '#EEF2EE',
  border: '#D6DFD8',
  textPrimary: '#162219',
  textSecondary: '#4B5D50',
  textInverse: '#FFFFFF',
  info: '#1D5E8C',
  infoSoft: '#E8F2F9',
  warning: '#9A5B00',
  warningSoft: '#FFF5E5',
  error: '#B42318',
  errorSoft: '#FEECEC',
  success: '#176E3A',
  successSoft: '#E6F5EC',
} as const;

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

export const TYPOGRAPHY = {
  display: { fontSize: 30, lineHeight: 38, fontWeight: '700' as const },
  title: { fontSize: 22, lineHeight: 28, fontWeight: '700' as const },
  heading: { fontSize: 17, lineHeight: 24, fontWeight: '600' as const },
  body: { fontSize: 15, lineHeight: 22, fontWeight: '400' as const },
  bodyStrong: { fontSize: 15, lineHeight: 22, fontWeight: '600' as const },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: '500' as const },
  micro: { fontSize: 12, lineHeight: 16, fontWeight: '600' as const },
} as const;
