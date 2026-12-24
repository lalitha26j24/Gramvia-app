import type { InformationSourceType } from '@/types/common';

export function getSourceLabel(type: InformationSourceType): string {
  return type === 'official' ? 'Official Source' : 'General Guidance';
}

export function formatAppIdentity(name: string, version: string): string {
  return `${name} v${version}`;
}
