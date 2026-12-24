export const APP_INFO = {
  name: 'Gramvia',
  tagline: 'Your Village. Your Rights. Your Digital Guide.',
  category: 'Government Services / Civic Technology / Digital Governance',
  packageId: 'in.gramvia.app',
  version: '1.0.0',
  initialRegion: 'Tamil Nadu, India',
  futureExpansion: 'All Indian States and Union Territories',
  positioning:
    'Gramvia is a citizen guidance and assistance platform, not a replacement for official government portals.',
} as const;

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English' },
  { code: 'ta', label: 'Tamil', nativeLabel: 'தமிழ்' },
] as const;

export const ENV_CONFIG = {
  appEnv: process.env.EXPO_PUBLIC_APP_ENV ?? 'development',
  apiBaseUrl: process.env.EXPO_PUBLIC_API_BASE_URL ?? 'http://localhost:5000/api/v1',
  defaultState: process.env.EXPO_PUBLIC_DEFAULT_STATE ?? 'Tamil Nadu',
  defaultLanguage: process.env.EXPO_PUBLIC_DEFAULT_LANGUAGE ?? 'en',
} as const;
