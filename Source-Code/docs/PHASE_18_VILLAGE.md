# Phase 18 — Village Development Explorer and Gram Sabha Companion

## What Was Built

- **Data & Verification Layer** (`src/data/villageDevelopment.ts`, `src/types/civic.ts`)
  - 6 public development plan categories aligned with `eGramSwaraj` / GPDP, Jal Jeevan Mission, Swachh Bharat Mission (Grameen), TNRD, and MGNREGA.
  - Plain-language civic glossary (GPDP, eGramSwaraj, 15th Finance Commission Tied/Untied Grants, Social Audit, Muster Roll, Gram Sabha Quorum).
  - Gram Sabha agenda guide, suggested citizen questions, and before/during/after participation steps.
  - Privacy sanitizer `sanitizeAreaForPublicMap` that strips exact GPS coordinates before grouping issues into general area cards.
- **Offline Storage** (`src/store/AppContext.tsx`)
  - Persists `gramSabhaNotes` (`isPersonalDraft: true`) and `suggestionDrafts` (`isOfficialRecord: false`).
- **Dedicated Screen** (`src/app/village.tsx`) — linked from Home dashboard (`src/app/(tabs)/index.tsx`) and registered in `src/app/_layout.tsx`.
  - **Development Tab:** Panchayat profile, public development plan categories, public asset types, honest progress/financial notes, official portal links, last-updated dates, and civic glossary.
  - **Gram Sabha Tab:** Public announcements, participation guide, agenda explanations with question prompts, personal meeting notes, and citizen suggestion drafts with Copy / PDF export.
  - **Issue Map Tab:** Privacy-preserving visualization of submitted/draft issues by category and general area/ward with exact GPS stripped and moderation status labeled.

## Integrity & Privacy Rules Enforced

- Zero fabricated budgets, rupee allocations, work completion percentages, or fake meeting minutes.
- Personal notes and suggestion drafts are explicitly labeled as non-official preparation records.
- Issue Map strips exact GPS coordinates and personal identifiers to protect citizen privacy.
