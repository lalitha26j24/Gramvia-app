export type InformationSourceType = 'official' | 'guidance';

export type SupportedLanguageCode = 'en' | 'ta';

export type LoadStatus = 'idle' | 'loading' | 'success' | 'empty' | 'error';

export interface SourceMetadata {
  type: InformationSourceType;
  sourceName: string;
  sourceUrl?: string;
  lastVerifiedDate: string;
}

export interface CoreCapability {
  id: string;
  title: string;
  description: string;
}
