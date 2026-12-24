import type {
  DevelopmentProjectCategory,
  GramSabhaAgendaItem,
  PublicDevelopmentPlanItem,
} from '@/types/civic';

const VERIFIED_DATE = '2026-12-24';

export const DEVELOPMENT_CATEGORIES: readonly DevelopmentProjectCategory[] = [
  'Water',
  'Sanitation',
  'Roads',
  'Lighting',
  'Livelihoods',
  'Community Assets',
];

export const PUBLIC_DEVELOPMENT_PLANS: readonly PublicDevelopmentPlanItem[] = [
  {
    id: 'plan-water-jjm',
    title: 'Rural Drinking Water Supply & Tap Connections (GPDP / JJM)',
    category: 'Water',
    description:
      'Village-level drinking water planning covers overhead tanks, distribution pipelines, leak repairs, and household tap connections prioritized in annual Panchayat plans.',
    progressStatusNote:
      'Live village-specific work progress is NOT preloaded in Gramvia. Open eGramSwaraj or Jal Jeevan Mission to view your Panchayat’s official reported progress.',
    financialInfoNote:
      'Exact approved budget and expenditure vary by village and financial year. Verify on eGramSwaraj > Financial Progress.',
    publicAssetType: 'Overhead Tank, Handpump, Distribution Pipeline, Household Tap',
    officialPortalUrl: 'https://egramswaraj.gov.in/',
    lastUpdatedDate: VERIFIED_DATE,
    source: {
      type: 'official',
      sourceName: 'Ministry of Panchayati Raj — eGramSwaraj',
      sourceUrl: 'https://egramswaraj.gov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'plan-sanitation-sbm',
    title: 'Solid Waste Management & Drainage Works (SBM-G)',
    category: 'Sanitation',
    description:
      'Covers village waste segregation sheds, household/street collection carts, greywater drainage channels, and community sanitary complexes.',
    progressStatusNote:
      'Check the Panchayat notice board or eGramSwaraj for reported status of specific street drains and sanitation works.',
    financialInfoNote:
      'Verify official grant allocations (e.g., SBM-G / Finance Commission funds) directly on eGramSwaraj.',
    publicAssetType: 'Drainage Channel, Segregation Shed, Community Sanitary Complex',
    officialPortalUrl: 'https://swachhbharatmission.ddws.gov.in/',
    lastUpdatedDate: VERIFIED_DATE,
    source: {
      type: 'official',
      sourceName: 'Swachh Bharat Mission (Grameen)',
      sourceUrl: 'https://swachhbharatmission.ddws.gov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'plan-roads',
    title: 'Village Link Roads, Culverts & Paver Blocks',
    category: 'Roads',
    description:
      'Annual GPDP proposals commonly include repair of damaged rural lanes, school approach paths, small culverts, and paver-block streets.',
    progressStatusNote:
      'Confirm whether a specific street is approved, ongoing, or completed in the official Gram Panchayat Action Plan on eGramSwaraj.',
    financialInfoNote:
      'Approved estimates and voucher details are published publicly only on official portals; Gramvia does not invent amounts.',
    publicAssetType: 'Village Road, Culvert, Paver-Block Lane',
    officialPortalUrl: 'https://egramswaraj.gov.in/',
    lastUpdatedDate: VERIFIED_DATE,
    source: {
      type: 'official',
      sourceName: 'eGramSwaraj — Approved Action Plan Reports',
      sourceUrl: 'https://egramswaraj.gov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'plan-streetlights',
    title: 'Public Streetlight Maintenance & LED Upgrades',
    category: 'Lighting',
    description:
      'Village Panchayats coordinate upkeep of streetlamp poles, timers, and energy-efficient LED replacements along public streets and bus stops.',
    progressStatusNote:
      'Report non-working poles with ward/pole details to the Village Panchayat or track official escalation via CM Helpline.',
    financialInfoNote:
      'Verify electricity/maintenance expenditures published in the Panchayat’s annual audit & Gram Sabha accounts.',
    publicAssetType: 'Streetlight Pole, Solar/LED Public Lamp',
    officialPortalUrl: 'https://www.tnrd.tn.gov.in/',
    lastUpdatedDate: VERIFIED_DATE,
    source: {
      type: 'official',
      sourceName: 'Rural Development & Panchayat Raj Dept, Tamil Nadu',
      sourceUrl: 'https://www.tnrd.tn.gov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'plan-mgnrega',
    title: 'MGNREGA Water Conservation & Rural Assets',
    category: 'Livelihoods',
    description:
      'Public works creating durable rural assets such as desilting ponds/tanks, strengthening bunds, tree plantation, and farm drainage while providing wage work.',
    progressStatusNote:
      'Check live muster rolls, work codes, and payment status for your Panchayat only on nrega.nic.in.',
    financialInfoNote:
      'Material/wage ratios and actual payments are available per work code on the official NREGA MIS report.',
    publicAssetType: 'Village Pond, Irrigation Channel, Bund, Plantation',
    officialPortalUrl: 'https://nrega.nic.in/',
    lastUpdatedDate: VERIFIED_DATE,
    source: {
      type: 'official',
      sourceName: 'Ministry of Rural Development — NREGA Portal',
      sourceUrl: 'https://nrega.nic.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'plan-community-assets',
    title: 'Community Halls, Libraries, Anganwadis & Schools',
    category: 'Community Assets',
    description:
      'Upkeep of shared public facilities including village libraries, Anganwadi centres, ration shops, community halls, and primary school infrastructure.',
    progressStatusNote:
      'Check Gram Sabha displays or eGramSwaraj geo-tagged asset records to verify reported facility upkeep.',
    financialInfoNote:
      'Confirm grant source (State/Central Finance Commission or CSR) through official Panchayat accounts.',
    publicAssetType: 'Anganwadi, Village Library, Panchayat Bhavan, School Wall',
    officialPortalUrl: 'https://egramswaraj.gov.in/',
    lastUpdatedDate: VERIFIED_DATE,
    source: {
      type: 'official',
      sourceName: 'eGramSwaraj Asset Directory',
      sourceUrl: 'https://egramswaraj.gov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
];

export const DEVELOPMENT_TERM_GLOSSARY: readonly { term: string; meaning: string }[] = [
  {
    term: 'GPDP (Grama Panchayat Development Plan)',
    meaning:
      'The annual village development plan prepared through citizen discussion in Gram Sabha to prioritize water, roads, sanitation, lighting, and welfare works.',
  },
  {
    term: 'eGramSwaraj',
    meaning:
      'Official Ministry of Panchayati Raj portal where citizens can publicly inspect Panchayat profiles, approved plans, reported work progress, and financial accounts.',
  },
  {
    term: '15th Finance Commission Grants (Tied vs. Untied)',
    meaning:
      'Central grants to Panchayats. "Tied" funds are reserved for specific priorities like drinking water and sanitation; "Untied" funds cover other eligible local needs.',
  },
  {
    term: 'Social Audit',
    meaning:
      'A public review where villagers compare official work records and spending against actual work visible on the ground.',
  },
  {
    term: 'Muster Roll',
    meaning:
      'The official attendance and wage record sheet used in MGNREGA works so workers can verify days worked.',
  },
  {
    term: 'Gram Sabha Quorum',
    meaning:
      'The minimum number of registered voters required to attend for the meeting to validly pass formal village resolutions.',
  },
];

export const GRAM_SABHA_AGENDA_GUIDE: readonly GramSabhaAgendaItem[] = [
  {
    id: 'ag-accounts',
    topic: 'Review of Panchayat Income & Expenditure',
    simpleExplanation:
      'Officers read out funds received (taxes, grants) and how money was spent on village services since the last meeting.',
    suggestedQuestions: [
      'Which ward received water or streetlight repair spending in the last quarter?',
      'Are the summary accounts displayed on the Panchayat notice board?',
    ],
  },
  {
    id: 'ag-previous-resolutions',
    topic: 'Action Taken on Previous Gram Sabha Resolutions',
    simpleExplanation:
      'Checks whether promises and requests recorded in the previous meeting were actually completed or forwarded.',
    suggestedQuestions: [
      'What is the current status of the road/drain resolution from the last meeting?',
      'If delayed, which higher office or department is handling the pending step?',
    ],
  },
  {
    id: 'ag-gpdp',
    topic: 'Annual Development Plan (GPDP) Priorities',
    simpleExplanation:
      'Citizens propose urgent public needs — drinking water, drains, lights, lanes, Anganwadi upkeep — for the upcoming year.',
    suggestedQuestions: [
      'Can we add the dark bus-stop junction or clogged school drain to the priority list?',
      'Which works are funded by Tied grants vs. Untied grants?',
    ],
  },
  {
    id: 'ag-welfare',
    topic: 'Beneficiary Verification & Welfare Awareness',
    simpleExplanation:
      'Public awareness on MGNREGA works, rural housing surveys, sanitation campaigns, and scheme eligibility.',
    suggestedQuestions: [
      'Where can eligible families verify the official housing/pension survey list?',
      'When will the next MGNREGA work allocation begin in our ward?',
    ],
  },
];

export const GRAM_SABHA_PARTICIPATION_STEPS: readonly string[] = [
  'Before: Check the Village Panchayat notice board for the confirmed date, time, venue, and printed agenda.',
  'Before: Write down 1–2 specific ward issues with exact street/landmark details in Personal Notes below.',
  'During: Sign the attendance register so quorum and your participation are officially recorded.',
  'During: Listen to accounts and previous resolutions first, then raise questions politely during open discussion.',
  'During: Ask that agreed village priorities or complaints be read back and entered in the official minutes.',
  'After: Note who will follow up and verify published reports later on eGramSwaraj or the notice board.',
];

export function sanitizeAreaForPublicMap(locationLabel: string): string {
  const withoutCoords = locationLabel.replace(/\(\s*-?\d+(\.\d+)?\s*,\s*-?\d+(\.\d+)?\s*\)/g, '').trim();
  const cleaned = withoutCoords.replace(/\s{2,}/g, ' ').trim();
  return cleaned || 'General Panchayat Area';
}
