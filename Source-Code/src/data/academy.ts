import type {
  DigitalPlatformGuide,
  LearningModule,
  QuizQuestion,
} from '@/types/civic';

const VERIFIED_DATE = '2026-12-24';

export const LEARNING_MODULES: readonly LearningModule[] = [
  {
    id: 'panchayat-responsibilities',
    title: 'Panchayat Responsibilities',
    summary: 'Know what your Village Panchayat, BDO, and Taluk Office actually handle.',
    readTimeMinutes: 3,
    lessons: [
      'Village Panchayats look after local drinking water, streetlights, sanitation, village roads, house tax, and Gram Sabha meetings.',
      'Block Development Offices (BDO) coordinate MGNREGA works, rural housing programs, and escalations from Village Panchayats.',
      'Taluk Offices and authorized e-Sevai centres handle revenue certificates (Community, Income, Nativity), Patta/Chitta, and pensions.',
    ],
    keyTakeaway: 'Approaching the right office first saves extra trips and delays.',
    officialPortalUrl: 'https://www.tnrd.tn.gov.in/',
  },
  {
    id: 'gram-sabha',
    title: 'Gram Sabha Participation',
    summary: 'How ordinary adult voters take part, question accounts, and propose village works.',
    readTimeMinutes: 3,
    lessons: [
      'Every adult registered voter in the Village Panchayat can attend Gram Sabha meetings — no fee or special pass is needed.',
      'Review accounts, ask about pending resolutions from the last meeting, and propose priority ward works for the annual GPDP.',
      'Request that important public complaints and agreed resolutions be entered into the official meeting minutes.',
    ],
    keyTakeaway: 'Your signature in the attendance register and polite questions shape village priorities.',
    officialPortalUrl: 'https://egramswaraj.gov.in/',
  },
  {
    id: 'citizen-rights',
    title: 'Citizen Rights & RTI',
    summary: 'Right to dated receipts, fair civic service, and public information under RTI.',
    readTimeMinutes: 4,
    lessons: [
      'Always request a dated receipt or official acknowledgement number when paying local taxes or submitting applications.',
      'Under the Right to Information (RTI) Act, 2005, any Indian citizen can ask a Public Information Officer (PIO) for specific public records.',
      'Ask clear factual questions ("provide copy of...") instead of vague opinions for faster RTI processing.',
    ],
    keyTakeaway: 'Keep copies of all applications, receipts, and official reference numbers safely.',
    officialPortalUrl: 'https://rtionline.gov.in/',
  },
  {
    id: 'government-schemes',
    title: 'Government Schemes Awareness',
    summary: 'How to discover genuine state and central welfare schemes safely.',
    readTimeMinutes: 3,
    lessons: [
      'Check official portals like myScheme.gov.in, scholarships.gov.in, pmkisan.gov.in, and tnesevai.tn.gov.in for genuine rules.',
      'Eligibility depends on official age, income, residency, occupation, or category conditions — never trust rumours promising guaranteed approval.',
      'Prepare required certificates early before scholarship or scheme deadlines close.',
    ],
    keyTakeaway: 'Verify eligibility only on official .gov.in / .nic.in portals — never pay informal middlemen.',
    officialPortalUrl: 'https://www.myscheme.gov.in/',
  },
  {
    id: 'application-procedures',
    title: 'Application Procedures',
    summary: 'Avoid rejections by checking spellings, clear scans, and receipts before applying.',
    readTimeMinutes: 3,
    lessons: [
      'Check that applicant name, parent name, date of birth, and address match identically across all supporting proofs.',
      'Use clear, cropped, readable scans when uploading documents at e-Sevai or online portals.',
      'Save the official acknowledgement number issued after submission to track real status online.',
    ],
    keyTakeaway: 'Complete, readable documents reduce verification queries and repeat visits.',
    officialPortalUrl: 'https://www.tnesevai.tn.gov.in/',
  },
  {
    id: 'public-grievance',
    title: 'Public Grievance Procedures',
    summary: 'Escalating unresolved water, streetlight, road, or sanitation issues step by step.',
    readTimeMinutes: 3,
    lessons: [
      'Start at the local level (Village Panchayat) with exact street/ward/landmark details and keep a dated copy.',
      'If unresolved after a reasonable period, escalate politely to the BDO or District Collectorate Grievance Day.',
      'Use official portals like Mudhalvarin Mugavari (cmhelpline.tnega.org) or CPGRAMS (pgportal.gov.in) for central departments.',
    ],
    keyTakeaway: 'Never confuse a local draft note ID with an official government grievance tracking number.',
    officialPortalUrl: 'https://cmhelpline.tnega.org/',
  },
  {
    id: 'digital-services',
    title: 'Digital Government Service Usage',
    summary: 'Navigating official apps safely using Digital Seva Academy walkthroughs.',
    readTimeMinutes: 3,
    lessons: [
      'Always verify the official domain (.gov.in, .nic.in, or verified .org portals such as crstn.org) before entering personal info.',
      'Download apps only from official app stores published by Government of India / State agencies.',
      'Log out on shared computers or cyber cafes after downloading certificates.',
    ],
    keyTakeaway: 'Gramvia guides you to the right official portal; sensitive transactions stay only on official platforms.',
    officialPortalUrl: 'https://www.digilocker.gov.in/',
  },
  {
    id: 'online-safety',
    title: 'Online Safety & Fraud Awareness',
    summary: 'Protect yourself from OTP scams, fake scheme links, and unauthorized agents.',
    readTimeMinutes: 4,
    lessons: [
      'No government officer will ever call asking for your OTP, ATM PIN, UPI PIN, or password.',
      'Be cautious of forwarded chat messages claiming "free cash scheme — click this unknown link".',
      'Never store unnecessary Aadhaar numbers, OTPs, or banking passwords inside third-party guidance apps.',
    ],
    keyTakeaway: 'Stop, verify on the official .gov.in portal, and never share OTPs with anyone.',
    officialPortalUrl: 'https://cybercrime.gov.in/',
  },
];

export const QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    id: 'q-pr-1',
    topicId: 'panchayat-responsibilities',
    type: 'mcq',
    prompt: 'Which office typically issues Community and Income Certificates in Tamil Nadu?',
    options: [
      'Village Panchayat Sanitation Wing',
      'Revenue Department / Taluk Office via e-Sevai',
      'Local Bus Stand Office',
      'Post Office',
    ],
    correctIndex: 1,
    explanation:
      'Revenue certificates (Community, Income, Nativity) are processed by Revenue officials (VAO/RI/Tahsildar) via authorized Tamil Nadu e-Sevai centres.',
  },
  {
    id: 'q-pr-2',
    topicId: 'panchayat-responsibilities',
    type: 'true_false',
    prompt: 'Village Panchayats handle local drinking water, streetlights, and house tax maintenance.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation:
      'Yes. Local utilities, sanitation, streetlighting, house tax, and Gram Sabha coordination are core Village Panchayat responsibilities.',
  },
  {
    id: 'q-gs-1',
    topicId: 'gram-sabha',
    type: 'true_false',
    prompt: 'Only government employees are allowed to speak in a Gram Sabha meeting.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation:
      'False! Every registered adult voter in the Village Panchayat can attend, ask questions, and participate in Gram Sabha discussions.',
  },
  {
    id: 'q-gs-2',
    topicId: 'gram-sabha',
    type: 'scenario',
    prompt:
      'Residents want a dark school junction added to next year’s village lighting plan. What is the best Gram Sabha action?',
    options: [
      'Wait silently until someone else notices',
      'Attend Gram Sabha, share exact pole location, and ask to record it in the minutes',
      'Pay an informal agent for a verbal promise',
      'Keep notes only on a private phone without sharing',
    ],
    correctIndex: 1,
    explanation:
      'Raising the specific need during Gram Sabha and requesting it be entered in the official minutes helps include it in the GPDP review.',
  },
  {
    id: 'q-cr-1',
    topicId: 'citizen-rights',
    type: 'mcq',
    prompt: 'Under the RTI Act, 2005, whom should you address to request specific public records?',
    options: [
      'Public Information Officer (PIO)',
      'Any random neighbour',
      'Unofficial cyber cafe staff',
      'Social media influencer',
    ],
    correctIndex: 0,
    explanation:
      'RTI requests are formally addressed to the Public Information Officer (PIO) of the concerned public authority.',
  },
  {
    id: 'q-cr-2',
    topicId: 'citizen-rights',
    type: 'true_false',
    prompt: 'You should always request a dated receipt or acknowledgement number after paying house tax.',
    options: ['True', 'False'],
    correctIndex: 0,
    explanation:
      'True. A numbered official receipt protects you as proof of payment for future ownership transfers, water connections, or audits.',
  },
  {
    id: 'q-sc-1',
    topicId: 'government-schemes',
    type: 'scenario',
    prompt:
      'A message on social media says a new pension guarantees instant approval if you pay an agent ₹500. What should you do?',
    options: [
      'Send ₹500 immediately to secure a spot',
      'Share your bank OTP so they can apply faster',
      'Verify the scheme directly on official .gov.in portals or Taluk/e-Sevai office',
      'Forward the message to everyone',
    ],
    correctIndex: 2,
    explanation:
      'Never pay unofficial middlemen or trust guaranteed approval claims. Verify schemes only through official government portals and offices.',
  },
  {
    id: 'q-ap-1',
    topicId: 'application-procedures',
    type: 'mcq',
    prompt: 'What is one of the most common reasons certificate applications get delayed or rejected?',
    options: [
      'Applying early before deadlines',
      'Spelling mismatch or blurry scanned supporting documents',
      'Keeping an acknowledgement slip',
      'Checking official portal instructions',
    ],
    correctIndex: 1,
    explanation:
      'Inconsistent name/address spellings and unreadable uploads frequently trigger verification queries or rejections.',
  },
  {
    id: 'q-pg-1',
    topicId: 'public-grievance',
    type: 'scenario',
    prompt:
      'You saved a streetlight complaint draft inside Gramvia (`GV-DRAFT-...`). Does that mean the government has received it?',
    options: [
      'Yes, it is officially submitted automatically',
      'No — it is a local draft until submitted to the Panchayat or an official portal like CM Helpline',
      'Yes, a lineman will arrive in 1 hour',
      'Only if you screenshot it',
    ],
    correctIndex: 1,
    explanation:
      'A Gramvia draft ID is strictly for personal preparation. Always file officially and obtain an official portal or office acknowledgement.',
  },
  {
    id: 'q-ds-1',
    topicId: 'digital-services',
    type: 'mcq',
    prompt: 'Which official Indian government platform lets citizens access verified digital certificates securely?',
    options: ['DigiLocker (digilocker.gov.in)', 'Unknown APK link', 'Random WhatsApp bot', 'Private blog'],
    correctIndex: 0,
    explanation:
      'DigiLocker is an official Digital India service for accessing issuer-verified digital documents with user consent.',
  },
  {
    id: 'q-os-1',
    topicId: 'online-safety',
    type: 'true_false',
    prompt: 'Government officers may ask for your banking OTP over the phone to release scheme funds.',
    options: ['True', 'False'],
    correctIndex: 1,
    explanation:
      'False! Legitimate government officers NEVER ask for OTPs, UPI PINs, or passwords over phone calls or chat messages.',
  },
  {
    id: 'q-os-2',
    topicId: 'online-safety',
    type: 'scenario',
    prompt:
      'You finished downloading a certificate at a shared computer shop. What should you do next?',
    options: [
      'Leave your account logged in for next time',
      'Save your password in the public browser',
      'Log out completely and delete your temporary downloaded copy from the public computer',
      'Share your login PIN with the shop helper',
    ],
    correctIndex: 2,
    explanation:
      'Always log out and remove personal downloads from shared computers to prevent misuse of your documents.',
  },
];

export const DIGITAL_SEVA_PLATFORMS: readonly DigitalPlatformGuide[] = [
  {
    id: 'plat-umang',
    name: 'UMANG',
    purpose: 'Unified Mobile Application for New-age Governance — single official gateway for many central and state citizen services.',
    whoUsesIt: 'Citizens looking for pensions, utility bills, employment, education, and government service access in one official app.',
    officialUrl: 'https://web.umang.gov.in/',
    guidedSteps: [
      'Open web.umang.gov.in or install the official UMANG app from Google Play / App Store.',
      'Select your preferred Indian language.',
      'Search for the required department or service name.',
      'Complete any login/OTP verification directly inside UMANG — never inside Gramvia.',
    ],
    safetyReminder: 'Verify the publisher is National e-Governance Division (NeGD) before installing.',
    source: {
      type: 'official',
      sourceName: 'UMANG Official Portal (NeGD)',
      sourceUrl: 'https://web.umang.gov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'plat-esevai',
    name: 'Tamil Nadu e-Sevai',
    purpose: 'Official portal for applying for Tamil Nadu revenue certificates, pensions, and citizen services.',
    whoUsesIt: 'Tamil Nadu residents needing Community, Income, Nativity, First Graduate, and similar certificates.',
    officialUrl: 'https://www.tnesevai.tn.gov.in/',
    guidedSteps: [
      'Check required documents using Gramvia Document Readiness first.',
      'Visit tnesevai.tn.gov.in or your nearest authorized e-Sevai centre.',
      'Confirm name spellings carefully before final submission.',
      'Collect and safely store the official acknowledgement slip for tracking status.',
    ],
    safetyReminder: 'Pay only the officially notified service fee and always collect a receipt.',
    source: {
      type: 'official',
      sourceName: 'Tamil Nadu e-Governance Agency (TNeGA)',
      sourceUrl: 'https://www.tnesevai.tn.gov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'plat-digilocker',
    name: 'DigiLocker',
    purpose: 'Official cloud wallet for accessing and storing consent-based, issuer-verified digital documents.',
    whoUsesIt: 'Students, job seekers, drivers, and citizens needing digital copies of certificates.',
    officialUrl: 'https://www.digilocker.gov.in/',
    guidedSteps: [
      'Open digilocker.gov.in or the official DigiLocker app.',
      'Sign in securely directly on DigiLocker (consent-based access only).',
      'Search your issuer (Board/University/Transport/State) to fetch verified records.',
      'Never share your DigiLocker PIN or OTP with anyone.',
    ],
    safetyReminder: 'Gramvia does NOT access DigiLocker without authorized API integration and your explicit consent.',
    source: {
      type: 'official',
      sourceName: 'DigiLocker — Digital India',
      sourceUrl: 'https://www.digilocker.gov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'plat-mygov',
    name: 'MyGov',
    purpose: 'Official citizen engagement platform for public consultations, ideas, quizzes, and government updates.',
    whoUsesIt: 'Citizens who want to read verified public campaigns and share constructive policy suggestions.',
    officialUrl: 'https://www.mygov.in/',
    guidedSteps: [
      'Visit mygov.in to browse open citizen discussions and verified awareness posts.',
      'Verify official campaign links and avoid look-alike websites.',
      'Optionally create your account directly on MyGov if participating.',
    ],
    safetyReminder: 'Check URLs always end in .gov.in.',
    source: {
      type: 'official',
      sourceName: 'MyGov India Official Portal',
      sourceUrl: 'https://www.mygov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'plat-cpgrams',
    name: 'CPGRAMS',
    purpose: 'Centralised Public Grievance Redress and Monitoring System for grievances involving Central Government ministries/departments.',
    whoUsesIt: 'Citizens needing to file or track unresolved complaints related to central services.',
    officialUrl: 'https://pgportal.gov.in/',
    guidedSteps: [
      'For village-level issues (water/lights/roads), approach your Panchayat or TN CM Helpline first.',
      'For central department issues, visit pgportal.gov.in.',
      'Describe your grievance clearly with dates and attach relevant receipts.',
      'Save the official registration number to track updates on CPGRAMS.',
    ],
    safetyReminder: 'Filing public grievances on CPGRAMS is free.',
    source: {
      type: 'official',
      sourceName: 'CPGRAMS — DARPG, Government of India',
      sourceUrl: 'https://pgportal.gov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'plat-cmhelpline',
    name: 'Mudhalvarin Mugavari (TN CM Helpline)',
    purpose: 'Official Tamil Nadu grievance portal for civic, local body, and state department complaints.',
    whoUsesIt: 'Tamil Nadu residents escalating unresolved village infrastructure or delayed service petitions.',
    officialUrl: 'https://cmhelpline.tnega.org/',
    guidedSteps: [
      'Draft your issue clearly with exact ward, street, and landmark details.',
      'Submit directly on cmhelpline.tnega.org and save the official petition ID.',
      'Track status ONLY on the official portal using that petition ID.',
    ],
    safetyReminder: 'Do not mistake a Gramvia local draft ID (`GV-DRAFT-...`) for an official CM Helpline ID.',
    source: {
      type: 'official',
      sourceName: 'Mudhalvarin Mugavari — TNeGA',
      sourceUrl: 'https://cmhelpline.tnega.org/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
  {
    id: 'plat-egramswaraj',
    name: 'eGramSwaraj',
    purpose: 'Official Panchayat transparency portal displaying profiles, approved GPDP plans, and financial progress.',
    whoUsesIt: 'Villagers, youth, SHG members, and Gram Sabha participants checking village development records.',
    officialUrl: 'https://egramswaraj.gov.in/',
    guidedSteps: [
      'Visit egramswaraj.gov.in.',
      'Choose State -> District -> Block -> Village Panchayat.',
      'Open Planning or Financial Progress reports to verify approved works publicly.',
    ],
    safetyReminder: 'Public viewing of village plans requires no payment or login.',
    source: {
      type: 'official',
      sourceName: 'Ministry of Panchayati Raj — eGramSwaraj',
      sourceUrl: 'https://egramswaraj.gov.in/',
      lastVerifiedDate: VERIFIED_DATE,
    },
  },
];
