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
    officeType: 'gram_panchayat',
    handles: [
      'Property / house tax assessment & collection',
      'Drinking water connection & pipe repair requests',
      'Streetlight maintenance & local sanitation',
      'Gram Sabha meeting notices & resolutions',
      'Building plan initial submission (eligible rural areas)',
      'MGNREGA Job Card request intake',
    ],
    serviceIds: [
      'srv-property-tax',
      'srv-water-connection',
      'srv-sanitation-request',
      'srv-building-permission',
      'srv-mgnrega',
    ],
    contactGuidance:
      'Local Panchayat Secretary phone numbers are NOT preloaded. Check your village notice board or the official TNRD portal.',
    typicalHoursNote: 'Typically weekday working hours; confirm locally on the Panchayat notice board.',
    verifiedHoursStatus: 'verify_locally',
    officialPortalUrl: 'https://www.tnrd.tn.gov.in/',
    addressGuidance:
      'Located within your revenue village / Grama Panchayat limit (exact street address varies by village).',
    mapQueryKeyword: 'Village Panchayat Office',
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
    officeType: 'bdo',
    handles: [
      'MGNREGA job card oversight & rural work approvals',
      'Rural housing scheme coordination (e.g., PMAY-G)',
      'Escalation of unresolved Village Panchayat complaints',
      'Village Panchayat Development Plan (GPDP) coordination',
    ],
    serviceIds: ['srv-mgnrega', 'srv-rural-housing', 'srv-sanitation-request', 'srv-water-connection'],
    contactGuidance:
      'Confirm your Block Development Officer contact details from your district portal or TNRD directory — never rely on unofficial listings.',
    typicalHoursNote: 'Standard Tamil Nadu government office weekday hours (check official holiday list).',
    verifiedHoursStatus: 'verify_locally',
    officialPortalUrl: 'https://www.tnrd.tn.gov.in/',
    addressGuidance: 'Located at your Panchayat Union / Block headquarters.',
    mapQueryKeyword: 'Block Development Office BDO',
    source: {
      type: 'official',
      sourceName: 'TNRD Panchayat Raj Portal',
      sourceUrl: 'https://www.tnrd.tn.gov.in/',
      lastVerifiedDate: '2026-12-24',
    },
  },
  {
    id: 'office-district-panchayat',
    name: 'District Panchayat Office (DRDA / Rural Development)',
    level: 'District',
    officeType: 'district_panchayat',
    handles: [
      'District-level Panchayat planning & grant coordination',
      'Multi-village rural development & sanitation oversight',
      'Social audit & GPDP district monitoring',
    ],
    serviceIds: ['srv-rural-housing', 'srv-mgnrega'],
    contactGuidance:
      'Contact details vary by district. Check the official District Administration portal or TNRD directory.',
    typicalHoursNote: 'Standard Tamil Nadu district office weekday hours; verify locally before visiting.',
    verifiedHoursStatus: 'verify_locally',
    officialPortalUrl: 'https://www.tnrd.tn.gov.in/',
    addressGuidance: 'Located at District Headquarters / District Collectorate campus (varies by district).',
    mapQueryKeyword: 'District Panchayat Office DRDA',
    source: {
      type: 'official',
      sourceName: 'Rural Development & Panchayat Raj Dept, Tamil Nadu',
      sourceUrl: 'https://www.tnrd.tn.gov.in/',
      lastVerifiedDate: '2026-12-24',
    },
  },
  {
    id: 'office-taluk-esevai',
    name: 'Tamil Nadu e-Sevai Centre (Authorized TNeGA / CSC)',
    level: 'Taluk',
    officeType: 'esevai',
    handles: [
      'Community, Income, Nativity & First Graduate certificates',
      'Patta / Chitta / FMB land record service requests',
      'Old age & social security pension filing',
      'Legal heir & other revenue certificate filing',
    ],
    serviceIds: [
      'srv-community-cert',
      'srv-income-cert',
      'srv-nativity-cert',
      'srv-old-age-pension',
      'srv-scholarship-portal',
    ],
    contactGuidance:
      'Use the official TNeGA e-Sevai centre locator on tnesevai.tn.gov.in to confirm authorized centres and contact info.',
    typicalHoursNote: 'Confirm working hours and token systems at your local authorized e-Sevai centre.',
    verifiedHoursStatus: 'verify_locally',
    officialPortalUrl: 'https://www.tnesevai.tn.gov.in/',
    addressGuidance: 'Available at Taluk headquarters and authorized village/town e-Sevai locations.',
    mapQueryKeyword: 'Tamil Nadu e-Sevai Centre',
    source: {
      type: 'official',
      sourceName: 'TNeGA — Tamil Nadu e-Sevai Portal',
      sourceUrl: 'https://www.tnesevai.tn.gov.in/',
      lastVerifiedDate: '2026-12-24',
    },
  },
  {
    id: 'office-taluk-revenue',
    name: 'Taluk Office (Revenue & Social Security)',
    level: 'Taluk',
    officeType: 'taluk',
    handles: [
      'VAO / RI / Tahsildar field verification for certificates',
      'Land record mutation, Patta/Chitta queries & survey',
      'Social security / Old Age Pension approvals',
    ],
    serviceIds: [
      'srv-community-cert',
      'srv-income-cert',
      'srv-nativity-cert',
      'srv-old-age-pension',
    ],
    contactGuidance:
      'Check your official District Revenue / Taluk directory for verified office numbers.',
    typicalHoursNote: 'Standard weekday government office hours; check public hearing day locally.',
    verifiedHoursStatus: 'verify_locally',
    officialPortalUrl: 'https://eservices.tn.gov.in/',
    addressGuidance: 'Located at your Taluk headquarters.',
    mapQueryKeyword: 'Taluk Office',
    source: {
      type: 'official',
      sourceName: 'Tamil Nadu Revenue Land Records e-Services',
      sourceUrl: 'https://eservices.tn.gov.in/',
      lastVerifiedDate: '2026-12-24',
    },
  },
  {
    id: 'office-birth-death',
    name: 'Birth & Death Registration Portal / Registrar (CRSTN)',
    level: 'State Portal',
    officeType: 'facility',
    handles: [
      'Birth registration & certificate download',
      'Death registration & certificate download',
      'Verification of issued civil registration records',
    ],
    serviceIds: ['srv-birth-cert', 'srv-death-cert'],
    contactGuidance:
      'Official online support details are listed on crstn.org. For local spelling corrections, approach the concerned Registrar.',
    typicalHoursNote: 'Online portal accessible 24×7; registrar verification during local office hours.',
    verifiedHoursStatus: 'online_24x7',
    officialPortalUrl: 'https://www.crstn.org/',
    addressGuidance: 'Online via CRSTN or through local Panchayat / Municipality / Corporation registrar.',
    mapQueryKeyword: 'Birth and Death Registrar Office',
    source: {
      type: 'official',
      sourceName: 'Civil Registration System Tamil Nadu (CRSTN)',
      sourceUrl: 'https://www.crstn.org/',
      lastVerifiedDate: '2026-12-24',
    },
  },
  {
    id: 'office-agriculture',
    name: 'Block Agriculture Extension Centre',
    level: 'Block',
    officeType: 'facility',
    handles: [
      'Farmer registration & PM-KISAN / Uzhavan guidance',
      'Crop advisory & seed/subsidy scheme verification',
    ],
    serviceIds: ['srv-pm-kisan'],
    contactGuidance:
      'Verify official Agricultural Extension Officer contacts directly through the Tamil Nadu Agriculture Dept or Block office.',
    typicalHoursNote: 'Standard weekday government office hours; confirm locally.',
    verifiedHoursStatus: 'verify_locally',
    officialPortalUrl: 'https://pmkisan.gov.in/',
    addressGuidance: 'Usually located at Block / Panchayat Union headquarters.',
    mapQueryKeyword: 'Agriculture Extension Centre',
    source: {
      type: 'official',
      sourceName: 'PM-KISAN / Agriculture Dept Portal',
      sourceUrl: 'https://pmkisan.gov.in/',
      lastVerifiedDate: '2026-12-24',
    },
  },
  {
    id: 'office-phc',
    name: 'Primary Health Centre (PHC / Government Hospital)',
    level: 'Village',
    officeType: 'facility',
    handles: [
      'Primary healthcare, maternal & child immunization',
      'CMCHIS health insurance awareness / referrals',
      'Hospital birth/death reporting records',
    ],
    serviceIds: ['srv-birth-cert', 'srv-death-cert'],
    contactGuidance:
      'Check verified district health helpline numbers on official TN Health / CMCHIS portals.',
    typicalHoursNote: 'Emergency/maternity services differ from OP timings — confirm directly at your local PHC.',
    verifiedHoursStatus: 'verify_locally',
    officialPortalUrl: 'https://www.cmchistn.com/',
    addressGuidance: 'Located at your Panchayat cluster or nearby town government hospital.',
    mapQueryKeyword: 'Primary Health Centre PHC',
    source: {
      type: 'official',
      sourceName: 'CMCHIS — Tamil Nadu Health Systems Project',
      sourceUrl: 'https://www.cmchistn.com/',
      lastVerifiedDate: '2026-12-24',
    },
  },
  {
    id: 'office-grievance',
    name: 'District Collectorate & Mudhalvarin Mugavari',
    level: 'District',
    officeType: 'collectorate',
    handles: [
      'Public grievance petitions (Grievance Day / online portal)',
      'Follow-up on delayed civic or revenue applications',
      'Inter-departmental rural infrastructure issues',
    ],
    serviceIds: ['srv-water-connection', 'srv-sanitation-request', 'srv-old-age-pension'],
    contactGuidance:
      'Submit official grievances on cmhelpline.tnega.org or check District Collectorate portals for Grievance Day details.',
    typicalHoursNote: 'Check your district collectorate schedule for public grievance day timings; portal available online.',
    verifiedHoursStatus: 'verify_locally',
    officialPortalUrl: 'https://cmhelpline.tnega.org/',
    addressGuidance: 'District Collectorate office or official online CM Helpline portal.',
    mapQueryKeyword: 'District Collectorate',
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

