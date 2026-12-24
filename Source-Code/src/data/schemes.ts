import type { GovScheme, SchemeCategory } from '@/types/civic';

const VERIFIED_DATE = '2026-12-24';

export const SCHEME_CATEGORIES: readonly SchemeCategory[] = [
  'Agriculture',
  'Education',
  'Women and child welfare',
  'Senior citizens',
  'Housing',
  'Employment',
  'Healthcare',
  'Social welfare',
  'Disability assistance',
  'Rural development',
];

export const GOVERNMENT_SCHEMES: readonly GovScheme[] = [
  {
    id: 'sch-pm-kisan',
    name: 'PM-KISAN Samman Nidhi',
    nameTa: 'பிரதம மந்திரி கிசான் சம்மான் நிதி',
    nameHi: 'पीएम-किसान सम्मान निधि',
    category: 'Agriculture',
    description: 'Central income-support scheme for eligible landholding farmer families.',
    eligibilityCriteria: [
      'Eligible landholding farmer families as defined by official Ministry of Agriculture guidelines.',
      'Exclusions apply for certain higher-income/constitutional/tax-paying categories — verify on portal.',
    ],
    requiredDocuments: ['Land ownership record (Patta/Chitta)', 'Identity proof', 'Official bank details (official portal only)'],
    benefits: 'Periodic direct benefit transfer per official Government of India notification.',
    applicationProcedure: [
      'Check eligibility guidelines and exclusions on pmkisan.gov.in.',
      'Visit Agriculture Extension Office or authorized CSC/e-Sevai for enrollment or e-KYC.',
    ],
    officialWebsite: 'https://pmkisan.gov.in/',
    responsibleAuthority: 'Ministry of Agriculture & Farmers Welfare',
    keywords: ['farmer', 'agriculture', 'kisan', 'farming', 'விவசாயம்', 'किसान'],
    matcher: { targetGroups: ['farmer', 'rural'] },
    source: {
      type: 'official',
      sourceName: 'PM-KISAN Official Portal',
      sourceUrl: 'https://pmkisan.gov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'sch-nsp',
    name: 'National & State Student Scholarships',
    nameTa: 'மாணவர் கல்வி உதவித்தொகைகள்',
    nameHi: 'राष्ट्रीय एवं राज्य छात्रवृत्ति योजनाएँ',
    category: 'Education',
    description: 'Educational scholarships for eligible school and college students across categories.',
    eligibilityCriteria: [
      'Enrolled in recognized school/college/institution.',
      'Family income, marks, or community criteria vary by individual scholarship scheme.',
    ],
    requiredDocuments: ['Admission/bonafide proof', 'Previous marksheet', 'Income & community certificate (if applicable)'],
    benefits: 'Tuition/maintenance support as defined in each official scheme guideline.',
    applicationProcedure: [
      'Browse eligible scholarships on scholarships.gov.in or Tamil Nadu Education portal.',
      'Verify deadlines with your institution nodal officer.',
    ],
    officialWebsite: 'https://scholarships.gov.in/',
    responsibleAuthority: 'Ministry of Education / State Welfare Departments',
    keywords: ['student', 'education', 'college', 'school', 'scholarship', 'கல்வி', 'மாணவர்', 'शिक्षा'],
    matcher: { minAge: 6, maxAge: 35, targetGroups: ['student'] },
    source: {
      type: 'official',
      sourceName: 'National Scholarship Portal (NSP)',
      sourceUrl: 'https://scholarships.gov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'sch-tn-women-welfare',
    name: 'Women & Child Welfare Assistance (TN Schemes)',
    nameTa: 'மகளிர் மற்றும் குழந்தைகள் நலத் திட்டங்கள்',
    nameHi: 'महिला एवं बाल कल्याण योजनाएँ (तमिलनाडु)',
    category: 'Women and child welfare',
    description: 'Overview of state women household support, maternal nutrition, and girl child education initiatives.',
    eligibilityCriteria: [
      'Criteria differ across individual Tamil Nadu schemes (household income, age, schooling, or residency).',
      'Always confirm the latest notification at official Tamil Nadu portals.',
    ],
    requiredDocuments: ['Smart Ration Card / residence proof', 'Identity proof', 'Scheme-specific certificates'],
    benefits: 'Financial support, nutrition, or education assistance depending on the specific scheme.',
    applicationProcedure: [
      'Use myScheme.gov.in or local Anganwadi / e-Sevai centre to verify currently open schemes.',
      'Never pay unofficial agents for registration.',
    ],
    officialWebsite: 'https://www.myscheme.gov.in/',
    responsibleAuthority: 'Dept of Social Welfare & Women Empowerment, Tamil Nadu',
    keywords: ['women', 'mother', 'girl', 'child', 'மகளிர்', 'குழந்தை', 'महिला'],
    matcher: { targetGroups: ['woman'] },
    source: {
      type: 'official',
      sourceName: 'myScheme — Official Scheme Discovery Portal',
      sourceUrl: 'https://www.myscheme.gov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'sch-ignoaps',
    name: 'Old Age Pension (IGNOAPS / State Social Security)',
    nameTa: 'முதியோர் ஓய்வூதியத் திட்டம்',
    nameHi: 'वृद्धावस्था पेंशन योजना (IGNOAPS)',
    category: 'Senior citizens',
    description: 'Monthly pension support for eligible senior citizens meeting age and household criteria.',
    eligibilityCriteria: [
      'Senior citizens meeting official age and income/destitution criteria (confirm current thresholds at Taluk Office).',
    ],
    requiredDocuments: ['Age proof', 'Address/residence proof', 'Income verification documents'],
    benefits: 'Monthly pension amount as notified officially by State/Central government.',
    applicationProcedure: [
      'Apply through authorized Tamil Nadu e-Sevai centre or Social Security Tahsildar.',
      'Retain official acknowledgement receipt.',
    ],
    officialWebsite: 'https://www.tnesevai.tn.gov.in/',
    responsibleAuthority: 'Revenue / Social Security Department',
    keywords: ['old', 'senior', 'elderly', 'pension', 'old people', 'முதியோர்', 'ஓய்வூதியம்', 'वृद्ध', 'पेंशन'],
    matcher: { minAge: 60, targetGroups: ['senior'], incomeLimited: true },
    source: {
      type: 'official',
      sourceName: 'Tamil Nadu e-Sevai / NSAP',
      sourceUrl: 'https://www.tnesevai.tn.gov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'sch-pmayg',
    name: 'Pradhan Mantri Awaas Yojana — Gramin (PMAY-G)',
    nameTa: 'பிரதம மந்திரி கிராமப்புற வீட்டு வசதித் திட்டம்',
    nameHi: 'प्रधानमंत्री आवास योजना — ग्रामीण (PMAY-G)',
    category: 'Housing',
    description: 'Rural housing assistance for eligible houseless families or those in kutcha houses.',
    eligibilityCriteria: [
      'Must qualify under official rural housing survey / priority list verified by Gram Sabha & BDO.',
    ],
    requiredDocuments: ['Residence & identity proof', 'Site/land details where applicable'],
    benefits: 'Phased construction assistance as notified in official PMAY-G guidelines.',
    applicationProcedure: [
      'Verify inclusion in official beneficiary list at the Village Panchayat / BDO office.',
      'Track official progress only on pmayg.nic.in.',
    ],
    officialWebsite: 'https://pmayg.nic.in/',
    responsibleAuthority: 'Ministry of Rural Development / BDO',
    keywords: ['house', 'housing', 'home', 'shelter', 'வீடு', 'आवास'],
    matcher: { targetGroups: ['rural'], housingNeed: true, incomeLimited: true },
    source: {
      type: 'official',
      sourceName: 'PMAY-G Official Portal',
      sourceUrl: 'https://pmayg.nic.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'sch-mgnrega',
    name: 'MGNREGA Rural Employment Guarantee',
    nameTa: 'மகாத்மா காந்தி தேசிய ஊரக வேலை உறுதித் திட்டம்',
    nameHi: 'मनरेगा ग्रामीण रोजगार गारंटी',
    category: 'Employment',
    description: 'Demand-based unskilled wage employment for rural households on local public assets.',
    eligibilityCriteria: ['Rural household adults willing to do unskilled manual work.'],
    requiredDocuments: ['Passport-size photos', 'Village residence & age proof'],
    benefits: 'Guaranteed employment opportunities subject to statutory household limits and notified wage rates.',
    applicationProcedure: ['Apply for a free Job Card at your Village Panchayat Office.'],
    officialWebsite: 'https://nrega.nic.in/',
    responsibleAuthority: 'Village Panchayat / Block Programme Officer',
    keywords: ['work', 'job', 'employment', '100 days', 'wage', 'வேலை', 'मनरेगा', 'रोजगार'],
    matcher: { minAge: 18, targetGroups: ['rural', 'worker'] },
    source: {
      type: 'official',
      sourceName: 'Ministry of Rural Development — NREGA',
      sourceUrl: 'https://nrega.nic.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'sch-cmchis',
    name: 'Chief Minister’s Comprehensive Health Insurance (CMCHIS)',
    nameTa: 'முதலமைச்சரின் விரிவான மருத்துவக் காப்பீட்டுத் திட்டம்',
    nameHi: 'मुख्यमंत्री व्यापक स्वास्थ्य बीमा योजना (तमिलनाडु)',
    category: 'Healthcare',
    description: 'Cashless treatment support at empanelled hospitals for eligible Tamil Nadu families.',
    eligibilityCriteria: [
      'Families meeting official annual income ceiling and Tamil Nadu Smart Ration Card criteria.',
    ],
    requiredDocuments: ['Smart Ration Card', 'Income Certificate from VAO/e-Sevai', 'Identity proof'],
    benefits: 'Coverage for listed procedures at empanelled government and private hospitals per current norms.',
    applicationProcedure: [
      'Verify official income limit and empanelled hospital list on cmchistn.com.',
      'Enroll at the District Collectorate kiosk or designated centre.',
    ],
    officialWebsite: 'https://www.cmchistn.com/',
    responsibleAuthority: 'Tamil Nadu Health Systems Project (TNHSP)',
    keywords: ['health', 'hospital', 'medical', 'insurance', 'மருத்துவம்', 'स्वास्थ्य'],
    matcher: { incomeLimited: true },
    source: {
      type: 'official',
      sourceName: 'CMCHIS Tamil Nadu Official Portal',
      sourceUrl: 'https://www.cmchistn.com/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'sch-social-welfare',
    name: 'Unified Social Welfare Discovery (myScheme)',
    nameTa: 'அனைத்து அரசு நலத்திட்டத் தேடல் (myScheme)',
    nameHi: 'एकीकृत कल्याण योजना खोज (myScheme)',
    category: 'Social welfare',
    description: 'Official Government of India platform to discover central and state schemes based on profile.',
    eligibilityCriteria: ['Open for discovery to all citizens; each scheme has its own official rules.'],
    requiredDocuments: ['Depends on selected scheme.'],
    benefits: 'Verified listing of hundreds of welfare programs with official application links.',
    applicationProcedure: ['Visit myscheme.gov.in and answer basic non-sensitive profile filters.'],
    officialWebsite: 'https://www.myscheme.gov.in/',
    responsibleAuthority: 'Ministry of Electronics & IT (Digital India)',
    keywords: ['welfare', 'social', 'all schemes', 'help', 'நலம்', 'योजना'],
    matcher: {},
    source: {
      type: 'official',
      sourceName: 'myScheme Official Government Portal',
      sourceUrl: 'https://www.myscheme.gov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'sch-disability',
    name: 'Differently Abled Welfare & UDID Guidance',
    nameTa: 'மாற்றுத்திறனாளிகள் நலம் & UDID அட்டை',
    nameHi: 'दिव्यांगजन कल्याण एवं UDID कार्ड',
    category: 'Disability assistance',
    description: 'Support for obtaining Unique Disability ID (UDID) and discovering eligible welfare allowances.',
    eligibilityCriteria: ['Persons with benchmark disabilities evaluated by authorized medical board.'],
    requiredDocuments: ['Medical assessment records', 'Identity & address proof', 'Passport photos'],
    benefits: 'Unified identification facilitating access to eligible state/central allowances and assistive devices.',
    applicationProcedure: [
      'Apply through swavlambancard.gov.in or contact your District Differently Abled Welfare Office.',
    ],
    officialWebsite: 'https://www.swavlambancard.gov.in/',
    responsibleAuthority: 'Dept for Welfare of Differently Abled Persons',
    keywords: ['disability', 'disabled', 'udid', 'handicap', 'மாற்றுத்திறனாளி', 'दिव्यांग'],
    matcher: { targetGroups: ['disability'] },
    source: {
      type: 'official',
      sourceName: 'UDID Official Portal — Swavlamban',
      sourceUrl: 'https://www.swavlambancard.gov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'sch-egramswaraj',
    name: 'Rural Development & Village Asset Transparency (eGramSwaraj)',
    nameTa: 'கிராம வளர்ச்சித் திட்டப் பார்வை (eGramSwaraj)',
    nameHi: 'ग्राम विकास पारदर्शिता (eGramSwaraj)',
    category: 'Rural development',
    description: 'Explore annual Gram Panchayat Development Plans, public works, and approved budgets.',
    eligibilityCriteria: ['Open public transparency platform for every citizen.'],
    requiredDocuments: ['No documents needed.'],
    benefits: 'Empowers citizens to verify village priorities and participate informed in Gram Sabha.',
    applicationProcedure: ['Select State -> District -> Block -> Village Panchayat on egramswaraj.gov.in.'],
    officialWebsite: 'https://egramswaraj.gov.in/',
    responsibleAuthority: 'Ministry of Panchayati Raj',
    keywords: ['village', 'development', 'budget', 'gram panchayat', 'கிராமம்', 'வளர்ச்சி', 'ग्राम विकास'],
    matcher: { targetGroups: ['rural'] },
    source: {
      type: 'official',
      sourceName: 'eGramSwaraj Official Portal',
      sourceUrl: 'https://egramswaraj.gov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
];

export interface EligibilityAnswers {
  group: 'all' | 'farmer' | 'student' | 'woman' | 'senior' | 'disability' | 'rural' | 'worker';
  lowIncome: boolean;
  housingNeed: boolean;
}

export function matchPotentialSchemes(answers: EligibilityAnswers): GovScheme[] {
  return GOVERNMENT_SCHEMES.filter((scheme) => {
    if (answers.group === 'all') {
      if (answers.housingNeed && scheme.matcher.housingNeed) return true;
      if (answers.lowIncome && scheme.matcher.incomeLimited) return true;
      return true;
    }
    const groupMatch = scheme.matcher.targetGroups?.includes(answers.group) ?? false;
    const housingMatch = answers.housingNeed && Boolean(scheme.matcher.housingNeed);
    const incomeMatch = answers.lowIncome && Boolean(scheme.matcher.incomeLimited);
    const universalMatch =
      !scheme.matcher.targetGroups && !scheme.matcher.housingNeed && !scheme.matcher.incomeLimited;
    return groupMatch || housingMatch || incomeMatch || universalMatch;
  });
}
