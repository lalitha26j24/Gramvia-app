import type { SourceVerification } from '@/types/civic';

const DEFAULT_REVIEW_CYCLE_DAYS = 180;

export function daysSinceDate(isoDate: string, now: Date = new Date()): number {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    return 0;
  }
  const diffMs = now.getTime() - parsed.getTime();
  return Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
}

export function isContentStale(source: SourceVerification, now: Date = new Date()): boolean {
  const cycle = source.reviewCycleDays ?? DEFAULT_REVIEW_CYCLE_DAYS;
  return daysSinceDate(source.lastVerifiedDate, now) > cycle;
}

export function getVerificationWarning(
  source: SourceVerification,
  now: Date = new Date(),
): string | null {
  if (isContentStale(source, now)) {
    return `Last verified on ${source.lastVerifiedDate}. Please re-verify current rules, fees, and timelines with the official portal or local office before submitting.`;
  }
  return null;
}

export function formatVerificationBadge(source: SourceVerification): string {
  return source.type === 'official' ? 'Official Source' : 'General Guidance';
}

