import type {
  DevelopmentHighlight,
  GlossaryItem,
  GovOffice,
  VerifiedAnnouncement,
} from '@/types/civic';

export const GOVERNMENT_OFFICES: readonly GovOffice[] = [
  {
    id: 'office-village-panchayat',
    name: 'Village Panchayat Office (Grama Panchayat)',
    level: 'Village',
    handles: [
      'Property / house tax assessment & collection',
      'Drinking water connection & pipe repair requests',
      'Streetlight maintenance & local sanitation',
      'Gram Sabha meeting notices & resolutions',
      'Building plan initial submission (eligible rural areas)',
    ],
    typicalHoursNote: 'Typically weekday working hours; confirm locally on the Panchayat notice board.',
    officialPortalUrl: 'https://www.tnrd.tn.gov.in/',
    addressGuidance: 'Located within your revenue village / Panchayat Union area.',
    source: {
      type: 'official',
      sourceName: 'Rural Development and Panchayat Raj Dept, Tamil Nadu',
      sourceUrl: 'https://www.tnrd.tn.gov.in/',
      lastVerifiedDate: '2026-12-24',
    },
  },
  {
    id: 'office-bdo',
    name: 'Block Development Office (BDO / Panchayat Union)',
    level: 'Block',
    handles: [
      'MGNREGA job card oversight & rural work approvals',
      'Rural housing scheme coordination (e.g., PMAY-G)',
      'Escalation of unresolved Village Panchayat complaints',
      'Village Panchayat Development Plan (GPDP) coordination',
    ],
    typicalHoursNote: 'Standard Tamil Nadu government office weekday hours (check holiday list).',
    officialPortalUrl: 'https://www.tnrd.tn.gov.in/',
    addressGuidance: 'Located at your Panchayat Union / Block headquarters.',
    source: {
      type: 'official',
      sourceName: 'TNRD Panchayat Raj Portal',
      sourceUrl: 'https://www.tnrd.tn.gov.in/',
      lastVerifiedDate: '2026-12-24',
    },
  },
  {
    id: 'office-taluk-esevai',
    name: 'Taluk Office / Tamil Nadu e-Sevai Centre',
    level: 'Taluk',
    handles: [
      'Community, Income, Nativity & First Graduate certificates',
      'Patta / Chitta / FMB land record services',
      'Old age & social security pension applications',
      'Legal heir certificate assistance',
    ],
    typicalHoursNote: 'Confirm working hours and token systems at your local e-Sevai centre.',
    officialPortalUrl: 'https://www.tnesevai.tn.gov.in/',
    addressGuidance: 'Available at Taluk headquarters and authorized village/town e-Sevai centres.',
    source: {
      type: 'official',
      sourceName: 'TNeGA — Tamil Nadu e-Sevai Portal',
      sourceUrl: 'https://www.tnesevai.tn.gov.in/',
      lastVerifiedDate: '2026-12-24',
    },
  },
  {
    id: 'office-birth-death',
    name: 'Birth & Death Registration Portal (CRSTN)',
    level: 'State Portal',
    handles: [
      'Birth registration & certificate download',
      'Death registration & certificate download',
      'Verification of issued civil registration records',
    ],
    typicalHoursNote: 'Online portal accessible 24×7; registrar verification during office hours.',
    officialPortalUrl: 'https://www.crstn.org/',
    addressGuidance: 'Online via CRSTN or through local Panchayat / Municipality registrar.',
    source: {
      type: 'official',
      sourceName: 'Civil Registration System Tamil Nadu (CRSTN)',
      sourceUrl: 'https://www.crstn.org/',
      lastVerifiedDate: '2026-12-24',
    },
  },
  {
    id: 'office-grievance',
    name: 'District Collectorate & Mudhalvarin Mugavari',
    level: 'District',
    handles: [
      'Public grievance petitions (Grievance Day / online portal)',
      'Follow-up on delayed civic or revenue applications',
      'Inter-departmental rural infrastructure issues',
    ],
    typicalHoursNote: 'Check your district collectorate schedule for public grievance day timings.',
    officialPortalUrl: 'https://cmhelpline.tnega.org/',
    addressGuidance: 'District Collectorate office or official online CM Helpline portal.',
    source: {
      type: 'official',
      sourceName: 'Mudhalvarin Mugavari — TN CM Helpline Portal',
      sourceUrl: 'https://cmhelpline.tnega.org/',
      lastVerifiedDate: '2026-12-24',
    },
  },
];

export const GLOSSARY_ITEMS: readonly GlossaryItem[] = [
  {
    id: 'g-gram-sabha',
    term: 'Gram Sabha',
    termTa: 'கிராம சபை',
    meaning:
      'A general meeting of all registered adult voters in a Village Panchayat to discuss plans, accounts, and village issues.',
    example: 'Citizens can ask about drinking water budgets or MGNREGA works during Gram Sabha.',
  },
  {
    id: 'g-patta',
    term: 'Patta',
    termTa: 'பட்டா',
    meaning: 'An official revenue land ownership record issued by the Tamil Nadu Revenue Department.',
    example: 'Required when verifying ownership for building permissions or agricultural loans.',
  },
  {
    id: 'g-chitta',
    term: 'Chitta',
    termTa: 'சிட்டா',
    meaning: 'A land record extract detailing land area, classification (wet/dry), and owner details.',
    example: 'Checked together with Patta on the Tamil Nadu e-Services land portal.',
  },
  {
    id: 'g-gpdp',
    term: 'GPDP (Grama Panchayat Development Plan)',
    termTa: 'கிராம ஊராட்சி வளர்ச்சித் திட்டம்',
    meaning:
      'An annual participatory village plan prepared with citizens to prioritize roads, water, sanitation, and welfare works.',
    example: 'Approved after discussion in the Gram Sabha meeting.',
  },
  {
    id: 'g-job-card',
    term: 'MGNREGA Job Card',
    termTa: '100 நாள் வேலை அட்டை',
    meaning:
      'A household registration card that entitles rural adult members who volunteer to do unskilled manual work under MGNREGA.',
    example: 'Issued free of cost after verification at the Village Panchayat / Block level.',
  },
  {
    id: 'g-esevai',
    term: 'e-Sevai Centre',
    termTa: 'இ-சேவை மையம்',
    meaning:
      'An authorized Tamil Nadu government service facilitation centre where citizens apply for certificates and online services.',
    example: 'Citizens receive an acknowledgement slip with a reference number when submitting.',
  },
  {
    id: 'g-rti',
    term: 'RTI (Right to Information)',
    termTa: 'தகவல் அறியும் உரிமை',
    meaning:
      'A legal right allowing Indian citizens to request official information and records from public authorities.',
    example: 'Used to seek information about public works spending or delayed responses.',
  },
];

export const VERIFIED_ANNOUNCEMENTS: readonly VerifiedAnnouncement[] = [
  {
    id: 'ann-gram-sabha',
    title: 'Statutory Gram Sabha Meetings in Tamil Nadu',
    summary:
      'Check your local Panchayat office notice board for exact meeting venue, agenda, and timing before statutory Gram Sabha dates.',
    category: 'Gram Sabha',
    source: {
      type: 'official',
      sourceName: 'Rural Development & Panchayat Raj Dept, Tamil Nadu',
      sourceUrl: 'https://www.tnrd.tn.gov.in/',
      lastVerifiedDate: '2026-12-24',
    },
  },
  {
    id: 'ann-esevai-ack',
    title: 'Always Collect Your Official Acknowledgement Number',
    summary:
      'When submitting any certificate or grievance application at e-Sevai or online portals, keep the official acknowledgement receipt for status tracking.',
    category: 'Citizen Notice',
    source: {
      type: 'guidance',
      sourceName: 'Gramvia Citizen Guidance',
      lastVerifiedDate: '2026-12-24',
    },
  },
  {
    id: 'ann-tnpds',
    title: 'Verify Land & Civil Records on Official Portals Only',
    summary:
      'Use only official .gov.in / .org portals such as tnesevai.tn.gov.in, crstn.org, and eservices.tn.gov.in. Never share OTPs with strangers.',
    category: 'Portal Update',
    source: {
      type: 'official',
      sourceName: 'Tamil Nadu e-Governance Agency (TNeGA)',
      sourceUrl: 'https://www.tnesevai.tn.gov.in/',
      lastVerifiedDate: '2026-12-24',
    },
  },
];

export const DEVELOPMENT_HIGHLIGHTS: readonly DevelopmentHighlight[] = [
  {
    id: 'dev-gpdp',
    title: 'Participatory Village Planning (GPDP)',
    area: 'Local Governance',
    description:
      'Villages prepare annual Grama Panchayat Development Plans covering drinking water, drainage, streetlights, rural roads, and sanitation priorities.',
    howCitizensParticipate:
      'Attend Gram Sabha meetings, propose ward-level needs, and review approved work lists on the eGramSwaraj portal.',
    source: {
      type: 'official',
      sourceName: 'Ministry of Panchayati Raj — eGramSwaraj',
      sourceUrl: 'https://egramswaraj.gov.in/',
      lastVerifiedDate: '2026-12-24',
    },
  },
  {
    id: 'dev-jjm',
    title: 'Household Water Access & Quality Awareness',
    area: 'Drinking Water',
    description:
      'Rural drinking water initiatives aim to improve safe tap-water availability and encourage local water-quality monitoring by village committees.',
    howCitizensParticipate:
      'Report broken pipelines or irregular supply to the Village Panchayat office and raise recurring issues during Gram Sabha.',
    source: {
      type: 'official',
      sourceName: 'Jal Jeevan Mission — Dept of Drinking Water & Sanitation',
      sourceUrl: 'https://jaljeevanmission.gov.in/',
      lastVerifiedDate: '2026-12-24',
    },
  },
];

export const AWARENESS_TIPS: readonly string[] = [
  'Never share your OTP, bank PIN, or Aadhaar number over phone calls or with unauthorized agents.',
  'Always ask for a dated receipt or official acknowledgement number when paying tax or submitting an application.',
  'Gram Sabha is open to every registered voter in the village — your voice helps set local priorities.',
  'Use official government portals (.gov.in / .nic.in) to verify fees, forms, and eligibility criteria.',
  'Before visiting an office, use Gramvia Document Readiness to avoid extra trips for missing copies.',
];

