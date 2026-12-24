import type { CoreCapability } from '@/types/common';

export const CORE_CAPABILITIES: readonly CoreCapability[] = [
  {
    id: 'panchayat-knowledge',
    title: 'Panchayat Knowledge',
    description: 'Understand local governance, village offices, and Gram Sabha participation.',
  },
  {
    id: 'service-discovery',
    title: 'Government Service Discovery',
    description: 'Find which civic service and office handles your request with clear steps.',
  },
  {
    id: 'document-readiness',
    title: 'Document Readiness',
    description: 'Check required documents before visiting offices or official portals.',
  },
  {
    id: 'scheme-discovery',
    title: 'Scheme Discovery',
    description: 'Explore relevant welfare schemes with verified official source references.',
  },
  {
    id: 'grievance-preparation',
    title: 'Grievance Preparation',
    description: 'Prepare clear local problem reports and understand official follow-up channels.',
  },
  {
    id: 'offline-multilingual',
    title: 'Offline & Regional Support',
    description: 'Access essential guidance offline in citizen-friendly English and Tamil.',
  },
] as const;
