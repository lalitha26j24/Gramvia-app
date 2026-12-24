export type InformationSourceType = 'official' | 'guidance';
export type AppLanguage = 'en' | 'ta' | 'hi';

export interface SourceVerification {
  type: InformationSourceType;
  sourceName: string;
  sourceUrl?: string;
  lastVerifiedDate: string; // YYYY-MM-DD
  reviewCycleDays?: number;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface RealLifeScenario {
  title: string;
  situation: string;
  actionTaken: string;
  outcomeNote: string;
}

export interface PanchayatGuide {
  id: string;
  slug: string;
  topicName: string;
  topicNameTa: string;
  topicNameHi: string;
  category: GuideCategory;
  summary: string;
  inSimpleWords: string;
  whoCanApply: string[];
  requiredDocuments: string[];
  applicationProcedure: string[];
  responsibleOffice: string;
  whereToApply: string;
  officialFees: string;
  expectedTimeline: string;
  commonMistakes: string[];
  whatHappensNext: string;
  commonRejectionReasons: string[];
  realLifeScenario: RealLifeScenario;
  sampleApplicationTitle: string;
  sampleApplicationBody: string;
  relatedServiceIds: string[];
  keywords: string[];
  source: SourceVerification;
}

export type GuideCategory =
  | 'participation'
  | 'registration'
  | 'tax-utilities'
  | 'sanitation'
  | 'permissions'
  | 'employment'
  | 'welfare'
  | 'grievance'
  | 'development'
  | 'governance'
  | 'rights';

export type ServiceCategory =
  | 'Certificates'
  | 'Revenue services'
  | 'Agriculture'
  | 'Education'
  | 'Employment'
  | 'Housing'
  | 'Health and welfare'
  | 'Local Panchayat services'
  | 'Utilities'
  | 'Permissions and registrations';

export interface GovService {
  id: string;
  name: string;
  nameTa: string;
  nameHi: string;
  category: ServiceCategory;
  overview: string;
  eligibility: string[];
  documents: string[];
  steps: string[];
  responsibleAuthority: string;
  applicationMethod: string;
  officialApplicationUrl: string;
  feesNote: string;
  timelineNote: string;
  faqs: ServiceFaq[];
  keywords: string[];
  journeyPrompts: string[];
  relatedGuideId?: string;
  source: SourceVerification;
}

export type SchemeCategory =
  | 'Agriculture'
  | 'Education'
  | 'Women and child welfare'
  | 'Senior citizens'
  | 'Housing'
  | 'Employment'
  | 'Healthcare'
  | 'Social welfare'
  | 'Disability assistance'
  | 'Rural development';

export interface SchemeEligibilityProfile {
  minAge?: number;
  maxAge?: number;
  targetGroups?: ('farmer' | 'student' | 'woman' | 'senior' | 'disability' | 'rural' | 'worker')[];
  incomeLimited?: boolean;
  housingNeed?: boolean;
}

export interface GovScheme {
  id: string;
  name: string;
  nameTa: string;
  nameHi: string;
  category: SchemeCategory;
  description: string;
  eligibilityCriteria: string[];
  requiredDocuments: string[];
  benefits: string;
  applicationProcedure: string[];
  officialWebsite: string;
  responsibleAuthority: string;
  keywords: string[];
  matcher: SchemeEligibilityProfile;
  source: SourceVerification;
}

export type OfficeFacilityType =
  | 'gram_panchayat'
  | 'bdo'
  | 'district_panchayat'
  | 'esevai'
  | 'taluk'
  | 'collectorate'
  | 'facility';

export interface GovOffice {
  id: string;
  name: string;
  level: 'Village' | 'Block' | 'Taluk' | 'District' | 'State Portal';
  officeType: OfficeFacilityType;
  handles: string[];
  serviceIds: string[];
  contactGuidance: string;
  typicalHoursNote: string;
  verifiedHoursStatus: 'verify_locally' | 'online_24x7';
  officialPortalUrl?: string;
  addressGuidance: string;
  mapQueryKeyword: string;
  coordinates?: { latitude: number; longitude: number };
  source: SourceVerification;
}

export interface GlossaryItem {
  id: string;
  term: string;
  termTa: string;
  meaning: string;
  example: string;
}

export interface VerifiedAnnouncement {
  id: string;
  title: string;
  summary: string;
  category: 'Gram Sabha' | 'Portal Update' | 'Citizen Notice' | 'Scheme Awareness';
  source: SourceVerification;
}

export interface DevelopmentHighlight {
  id: string;
  title: string;
  area: string;
  description: string;
  howCitizensParticipate: string;
  source: SourceVerification;
}

export type IssueCategory =
  | 'Drinking water'
  | 'Roads'
  | 'Streetlights'
  | 'Drainage'
  | 'Garbage'
  | 'Public sanitation'
  | 'Public buildings'
  | 'Other local infrastructure';

export type IssueSyncStatus =
  | 'local_draft'
  | 'sent_to_gramvia_backend'
  | 'submitted_to_government';

export interface VillageIssueReport {
  id: string;
  localReferenceId: string;
  title: string;
  description: string;
  category: IssueCategory;
  locationLabel: string;
  coordinates?: { latitude: number; longitude: number };
  imageUri?: string;
  createdAt: string;
  status: IssueSyncStatus;
  adminNote?: string;
}

export type DocumentCategory =
  | 'Identity proof'
  | 'Address proof'
  | 'Income certificate'
  | 'Community certificate'
  | 'Educational certificate'
  | 'Supporting application document';

export interface OrganizedDocument {
  id: string;
  label: string;
  category: DocumentCategory;
  imageUri?: string;
  extractedTextSnippet: string;
  ocrNote: string;
  addedAt: string;
  matchedServiceIds: string[];
}

export type LetterKind = 'application' | 'complaint' | 'follow_up';

export interface SavedLetterDraft {
  id: string;
  kind: LetterKind;
  title: string;
  recipientOffice: string;
  applicantName: string;
  villageOrWard: string;
  subject: string;
  body: string;
  updatedAt: string;
}

export interface SavedChecklist {
  id: string;
  serviceId: string;
  serviceName: string;
  items: { label: string; ready: boolean }[];
  notes: string;
  updatedAt: string;
}

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  createdAt: string;
  references?: { title: string; sourceUrl?: string; type: InformationSourceType; id?: string }[];
  isUncertain?: boolean;
  suggestedFollowUps?: string[];
  recommendedAction?: { label: string; route: string; params?: Record<string, string> };
  flaggedIncorrect?: boolean;
}

export interface UserProfile {
  isGuest: boolean;
  displayName: string;
  state: string;
  district: string;
  localBody: string;
  familyAssistanceMode: boolean;
  activeFamilyMemberLabel: string;
  registeredAt?: string;
}

export type TrackerStatusSource = 'local_manual' | 'verified_official';

export type TrackedApplicationStatus =
  | 'preparing'
  | 'ready_to_submit'
  | 'manually_submitted'
  | 'follow_up_needed'
  | 'completed_local';

export interface StatusTimelineEvent {
  id: string;
  date: string;
  label: string;
  note?: string;
  source: TrackerStatusSource;
}

export interface TrackedApplication {
  id: string;
  title: string;
  serviceName: string;
  responsibleOffice: string;
  officialReferenceNumber?: string;
  referenceIsVerified: boolean;
  status: TrackedApplicationStatus;
  statusSource: TrackerStatusSource;
  followUpDate?: string; // YYYY-MM-DD
  followUpNotes: string;
  timeline: StatusTimelineEvent[];
  createdAt: string;
  updatedAt: string;
}

export type ReminderCategory = 'application' | 'complaint' | 'checklist' | 'other';

export interface FollowUpReminder {
  id: string;
  title: string;
  dueDate: string; // YYYY-MM-DD
  category: ReminderCategory;
  note?: string;
  linkedId?: string;
  done: boolean;
  createdAt: string;
}

export interface NotificationPreferences {
  followUpRemindersEnabled: boolean;
  checklistRemindersEnabled: boolean;
  gramSabhaAlertsEnabled: boolean;
  reminderDaysBefore: 0 | 1 | 3 | 7;
}

export type DevelopmentProjectCategory =
  | 'Water'
  | 'Sanitation'
  | 'Roads'
  | 'Lighting'
  | 'Livelihoods'
  | 'Community Assets';

export interface PublicDevelopmentPlanItem {
  id: string;
  title: string;
  category: DevelopmentProjectCategory;
  description: string;
  progressStatusNote: string;
  financialInfoNote: string;
  publicAssetType: string;
  officialPortalUrl: string;
  lastUpdatedDate: string;
  source: SourceVerification;
}

export interface GramSabhaAgendaItem {
  id: string;
  topic: string;
  simpleExplanation: string;
  suggestedQuestions: string[];
}

export interface GramSabhaNote {
  id: string;
  meetingLabel: string;
  notes: string;
  createdAt: string;
  isPersonalDraft: true;
}

export interface CitizenSuggestionDraft {
  id: string;
  topic: string;
  areaOrWard: string;
  proposalText: string;
  createdAt: string;
  isOfficialRecord: false;
}

export type LearningTopicId =
  | 'panchayat-responsibilities'
  | 'gram-sabha'
  | 'citizen-rights'
  | 'government-schemes'
  | 'application-procedures'
  | 'public-grievance'
  | 'digital-services'
  | 'online-safety';

export interface LearningModule {
  id: LearningTopicId;
  title: string;
  summary: string;
  readTimeMinutes: number;
  lessons: string[];
  keyTakeaway: string;
  officialPortalUrl?: string;
}

export type QuizQuestionType = 'mcq' | 'true_false' | 'scenario';

export interface QuizQuestion {
  id: string;
  topicId: LearningTopicId;
  type: QuizQuestionType;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  topicId: LearningTopicId | 'mixed';
  topicLabel: string;
  score: number;
  total: number;
  percent: number;
  completedAt: string;
}

export interface DigitalPlatformGuide {
  id: string;
  name: string;
  purpose: string;
  whoUsesIt: string;
  officialUrl: string;
  guidedSteps: string[];
  safetyReminder: string;
  source: SourceVerification;
}




