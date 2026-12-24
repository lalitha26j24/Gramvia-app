import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

import { getStoredJson, setStoredJson } from '@/services/storage';
import type {
  AiChatMessage,
  OrganizedDocument,
  SavedChecklist,
  SavedLetterDraft,
  UserProfile,
  VillageIssueReport,
} from '@/types/civic';

const STORE_KEY = 'gramvia_app_state_v1';

interface PersistedAppState {
  onboardingDone: boolean;
  profile: UserProfile;
  recentGuideIds: string[];
  recentSearches: string[];
  checklists: SavedChecklist[];
  letters: SavedLetterDraft[];
  documents: OrganizedDocument[];
  issues: VillageIssueReport[];
  chatMessages: AiChatMessage[];
}

const DEFAULT_PROFILE: UserProfile = {
  isGuest: true,
  displayName: 'Citizen Guest',
  state: 'Tamil Nadu',
  district: 'Coimbatore',
  localBody: 'Village Panchayat (Grama Panchayat)',
  familyAssistanceMode: false,
  activeFamilyMemberLabel: 'Self',
};

const INITIAL_CHAT: AiChatMessage[] = [
  {
    id: 'ai-welcome',
    role: 'assistant',
    createdAt: new Date().toISOString(),
    text: 'Vanakkam! I am Gramvia AI Guide. Ask me about Village Panchayat services, required documents, welfare schemes, Gram Sabha participation, or how to report a local issue. I only use verified local guides and official portal links.',
    references: [
      {
        title: 'Tamil Nadu Rural Development (TNRD)',
        sourceUrl: 'https://www.tnrd.tn.gov.in/',
        type: 'official',
      },
    ],
    suggestedFollowUps: [
      'My village streetlight is not working',
      'Baby birth certificate guide',
      'House tax name transfer',
      'Old age pension guidance',
    ],
  },
];

const DEFAULT_STATE: PersistedAppState = {
  onboardingDone: false,
  profile: DEFAULT_PROFILE,
  recentGuideIds: ['guide-gram-sabha'],
  recentSearches: [],
  checklists: [],
  letters: [],
  documents: [],
  issues: [],
  chatMessages: INITIAL_CHAT,
};

interface AppContextValue extends PersistedAppState {
  isHydrated: boolean;
  completeOnboarding: (updates?: Partial<UserProfile>) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  recordGuideVisit: (guideId: string) => void;
  recordSearch: (query: string) => void;
  saveChecklist: (checklist: SavedChecklist) => void;
  deleteChecklist: (id: string) => void;
  saveLetter: (letter: SavedLetterDraft) => void;
  deleteLetter: (id: string) => void;
  addDocument: (doc: OrganizedDocument) => void;
  deleteDocument: (id: string) => void;
  addIssueReport: (report: VillageIssueReport) => void;
  deleteIssueReport: (id: string) => void;
  appendChatMessages: (messages: AiChatMessage[]) => void;
  flagAiMessage: (id: string) => void;
  clearChatHistory: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedAppState>(DEFAULT_STATE);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    getStoredJson<Partial<PersistedAppState>>(STORE_KEY).then((saved) => {
      if (!active) return;
      if (saved) {
        setState({
          ...DEFAULT_STATE,
          ...saved,
          profile: { ...DEFAULT_PROFILE, ...(saved.profile ?? {}) },
          chatMessages:
            saved.chatMessages && saved.chatMessages.length > 0 ? saved.chatMessages : INITIAL_CHAT,
        });
      }
      setIsHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const commitState = useCallback((updater: (prev: PersistedAppState) => PersistedAppState) => {
    setState((prev) => {
      const next = updater(prev);
      void setStoredJson(STORE_KEY, next);
      return next;
    });
  }, []);

  const completeOnboarding = useCallback(
    (updates?: Partial<UserProfile>) => {
      commitState((prev) => ({
        ...prev,
        onboardingDone: true,
        profile: { ...prev.profile, ...(updates ?? {}) },
      }));
    },
    [commitState],
  );

  const updateProfile = useCallback(
    (updates: Partial<UserProfile>) => {
      commitState((prev) => ({
        ...prev,
        profile: { ...prev.profile, ...updates },
      }));
    },
    [commitState],
  );

  const recordGuideVisit = useCallback(
    (guideId: string) => {
      commitState((prev) => ({
        ...prev,
        recentGuideIds: [guideId, ...prev.recentGuideIds.filter((id) => id !== guideId)].slice(0, 8),
      }));
    },
    [commitState],
  );

  const recordSearch = useCallback(
    (query: string) => {
      const trimmed = query.trim();
      if (!trimmed) return;
      commitState((prev) => ({
        ...prev,
        recentSearches: [
          trimmed,
          ...prev.recentSearches.filter((q) => q.toLowerCase() !== trimmed.toLowerCase()),
        ].slice(0, 8),
      }));
    },
    [commitState],
  );

  const saveChecklist = useCallback(
    (checklist: SavedChecklist) => {
      commitState((prev) => ({
        ...prev,
        checklists: [checklist, ...prev.checklists.filter((c) => c.id !== checklist.id)].slice(0, 20),
      }));
    },
    [commitState],
  );

  const deleteChecklist = useCallback(
    (id: string) => {
      commitState((prev) => ({
        ...prev,
        checklists: prev.checklists.filter((c) => c.id !== id),
      }));
    },
    [commitState],
  );

  const saveLetter = useCallback(
    (letter: SavedLetterDraft) => {
      commitState((prev) => ({
        ...prev,
        letters: [letter, ...prev.letters.filter((l) => l.id !== letter.id)].slice(0, 25),
      }));
    },
    [commitState],
  );

  const deleteLetter = useCallback(
    (id: string) => {
      commitState((prev) => ({
        ...prev,
        letters: prev.letters.filter((l) => l.id !== id),
      }));
    },
    [commitState],
  );

  const addDocument = useCallback(
    (doc: OrganizedDocument) => {
      commitState((prev) => ({
        ...prev,
        documents: [doc, ...prev.documents].slice(0, 30),
      }));
    },
    [commitState],
  );

  const deleteDocument = useCallback(
    (id: string) => {
      commitState((prev) => ({
        ...prev,
        documents: prev.documents.filter((d) => d.id !== id),
      }));
    },
    [commitState],
  );

  const addIssueReport = useCallback(
    (report: VillageIssueReport) => {
      commitState((prev) => ({
        ...prev,
        issues: [report, ...prev.issues].slice(0, 40),
      }));
    },
    [commitState],
  );

  const deleteIssueReport = useCallback(
    (id: string) => {
      commitState((prev) => ({
        ...prev,
        issues: prev.issues.filter((i) => i.id !== id),
      }));
    },
    [commitState],
  );

  const appendChatMessages = useCallback(
    (messages: AiChatMessage[]) => {
      commitState((prev) => ({
        ...prev,
        chatMessages: [...prev.chatMessages, ...messages].slice(-60),
      }));
    },
    [commitState],
  );

  const flagAiMessage = useCallback(
    (id: string) => {
      commitState((prev) => ({
        ...prev,
        chatMessages: prev.chatMessages.map((m) =>
          m.id === id ? { ...m, flaggedIncorrect: true } : m,
        ),
      }));
    },
    [commitState],
  );

  const clearChatHistory = useCallback(() => {
    commitState((prev) => ({ ...prev, chatMessages: INITIAL_CHAT }));
  }, [commitState]);

  const value = useMemo<AppContextValue>(
    () => ({
      ...state,
      isHydrated,
      completeOnboarding,
      updateProfile,
      recordGuideVisit,
      recordSearch,
      saveChecklist,
      deleteChecklist,
      saveLetter,
      deleteLetter,
      addDocument,
      deleteDocument,
      addIssueReport,
      deleteIssueReport,
      appendChatMessages,
      flagAiMessage,
      clearChatHistory,
    }),
    [
      state,
      isHydrated,
      completeOnboarding,
      updateProfile,
      recordGuideVisit,
      recordSearch,
      saveChecklist,
      deleteChecklist,
      saveLetter,
      deleteLetter,
      addDocument,
      deleteDocument,
      addIssueReport,
      deleteIssueReport,
      appendChatMessages,
      flagAiMessage,
      clearChatHistory,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppStore(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppStore must be used inside AppProvider');
  }
  return ctx;
}

