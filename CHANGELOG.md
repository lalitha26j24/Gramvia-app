# Changelog

All notable commit-by-commit progressions for this project are documented in this file (most recent first).

---

## [0eb1846] - 2026-12-24 15:54:11 IST

- **Progression**: `17914a1` --> `4262798` --> `0eb1846`
- **Old Commit Hash**: `17914a1`
- **New Commit Hash**: `0eb1846`
- **Timestamp (IST)**: `2026-12-24 15:54:11 IST`
- **Commit Message**: `feat(phase-19): add civic learning academy, quiz engine, and Digital Seva guides`

### Progression Summary
Implemented Phase 19 (Civic Learning, Citizen Rights, and Digital Seva Academy) in `Source-Code/` with 8 learning modules, read-aloud lesson playback, completion tracking, and official links.
Added a 12-question Quiz Engine (`src/services/academyEngine.ts`, `src/data/academy.ts`) supporting MCQ, True/False, and Scenario questions, topic/mixed modes, immediate explanations, score history, and mastery tiers.
Added Digital Seva Academy guides with safe instructions and official HTTPS links for UMANG, TN e-Sevai, DigiLocker, MyGov, CPGRAMS, CM Helpline, and eGramSwaraj, built `src/app/academy.tsx`, linked from Home, and added unit tests plus `docs/PHASE_19_ACADEMY.md`.
Verified `tsc --noEmit` (0 errors), ESLint (0 errors), Jest (6/6 suites, 26/26 tests passed), and Expo web export (998 modules, 22 route bundles).

### Keylogger Report
`setup/keylogger/Windows/logs/` contains five local session logs from 2026-12-24; newest file is `2026-12-24__15-02-46.log` (102 B) following `2026-12-24__14-47-42.log` (5.8 KB).
Log files remain local and gitignored; no raw keystrokes are copied into this changelog.
Phase 19 implementation, tests, and verification runs were performed through the AI coding assistant.

---

## [17914a1] - 2026-12-24 15:48:06 IST

- **Progression**: `9ecbf58` --> `45c4dc3` --> `17914a1`
- **Old Commit Hash**: `9ecbf58`
- **New Commit Hash**: `17914a1`
- **Timestamp (IST)**: `2026-12-24 15:48:06 IST`
- **Commit Message**: `feat(phase-18): add village development explorer, Gram Sabha companion, and privacy-safe issue map`

### Progression Summary
Implemented Phase 18 (Village Development Explorer and Gram Sabha Companion) in `Source-Code/` with 6 public development plan categories aligned with `eGramSwaraj` / GPDP, Jal Jeevan Mission, SBM-G, TNRD, and MGNREGA (no fabricated budgets or amounts).
Added `src/data/villageDevelopment.ts` covering civic glossary terms, Gram Sabha agenda guide with question ideas, participation steps, and `sanitizeAreaForPublicMap` to strip exact GPS coordinates.
Extended `AppContext` to persist personal `gramSabhaNotes` and `suggestionDrafts` offline, built `src/app/village.tsx` (Development, Gram Sabha, and Issue Map tabs), linked it from Home, and added unit tests plus `docs/PHASE_18_VILLAGE.md`.
Verified `tsc --noEmit` (0 errors), ESLint (0 errors), Jest (5/5 suites, 22/22 tests passed), and Expo web export (995 modules, 21 route bundles).

### Keylogger Report
`setup/keylogger/Windows/logs/` contains five local session logs from 2026-12-24; newest file is `2026-12-24__15-02-46.log` (102 B) following `2026-12-24__14-47-42.log` (5.8 KB).
Log files remain local and gitignored; no raw keystrokes are copied into this changelog.
Phase 18 implementation, tests, and verification runs were performed through the AI coding assistant.

---

## [9ecbf58] - 2026-12-24 15:37:18 IST

- **Progression**: `78ef7a9` --> `f884fb8` --> `9ecbf58`
- **Old Commit Hash**: `78ef7a9`
- **New Commit Hash**: `9ecbf58`
- **Timestamp (IST)**: `2026-12-24 15:37:18 IST`
- **Commit Message**: `feat(phase-17): add office finder, smart location routing, and map links`

### Progression Summary
Implemented Phase 17 (Government Office Finder and Smart Location Routing) in `Source-Code/` by expanding `GovOffice` and `GOVERNMENT_OFFICES` to cover Gram Panchayat, BDO, District Panchayat (DRDA), e-Sevai, Taluk Office, CRSTN, Agriculture Extension, PHC, and Collectorate / CM Helpline.
Added `src/services/officeRouting.ts` with honest haversine distance calculation (no fake building GPS coordinates), safe district-scoped Google Maps search and directions links, and jurisdiction-aware smart office routing.
Upgraded `src/app/offices.tsx` with Smart Office Router and All Offices Directory modes, all 38 Tamil Nadu districts, 4 local body types, and optional GPS permission flow, plus unit tests and `docs/PHASE_17_OFFICES.md`.
Verified `tsc --noEmit` (0 errors), ESLint (0 errors), Jest (4/4 suites, 19/19 tests passed), and Expo web export (993 modules, 20 route bundles).

### Keylogger Report
`setup/keylogger/Windows/logs/` contains five local session logs from 2026-12-24; newest file is `2026-12-24__15-02-46.log` (102 B) following `2026-12-24__14-47-42.log` (5.8 KB).
Log files remain local and gitignored; no raw keystrokes are copied into this changelog.
Phase 17 implementation, tests, and verification runs were performed through the AI coding assistant.

---

## [78ef7a9] - 2026-12-24 15:16:31 IST

- **Progression**: `b03c9b6` --> `65e77d6` --> `78ef7a9`
- **Old Commit Hash**: `b03c9b6`
- **New Commit Hash**: `78ef7a9`
- **Timestamp (IST)**: `2026-12-24 15:16:31 IST`
- **Commit Message**: `feat(phase-16): add personal activity tracker, reminders, timeline, and export`

### Progression Summary
Implemented Phase 16 (Application Tracking, Notifications, and Follow-Ups) in `Source-Code/` with new `TrackedApplication`, `StatusTimelineEvent`, `FollowUpReminder`, and `NotificationPreferences` types.
Added `src/services/activityTracker.ts` with honest manual vs. verified status labeling, ISO date validation, overdue/due-soon urgency checks, unified chronological history, and text/PDF export helpers.
Extended `AppContext` for offline persistence and upgraded `src/app/(tabs)/activity.tsx` into a 5-section tracker (Overview, Apps, Reminders, History, Alerts), plus unit tests and `docs/PHASE_16_TRACKING.md`.
Verified `tsc --noEmit` (0 errors), ESLint (0 errors), Jest (3/3 suites, 15/15 tests passed), and Expo web export (992 modules, 20 route bundles).

### Keylogger Report
`setup/keylogger/Windows/logs/` contains five local session logs from 2026-12-24; newest file is `2026-12-24__15-02-46.log` (102 B) following `2026-12-24__14-47-42.log` (5.8 KB).
Log files remain strictly local and gitignored; no raw keystrokes are copied into this changelog.
Phase 16 implementation, unit tests, and verification runs were performed through the AI coding assistant.

---

## [b03c9b6] - 2026-12-24 14:59:32 IST

- **Progression**: `c11ce28` --> `1418c14` --> `b03c9b6`
- **Old Commit Hash**: `c11ce28`
- **New Commit Hash**: `b03c9b6`
- **Timestamp (IST)**: `2026-12-24 14:59:32 IST`
- **Commit Message**: `feat(phases-2-15): implement Gramvia design system, navigation, knowledge, AI, search, docs, and issues`

### Progression Summary
Implemented Gramvia Phases 2–15 in `Source-Code/` including the Deep Green / Navy Blue / Warm White design system (Light, Dark, High-Contrast themes, adjustable text scale, custom logo and PNG assets), 15 reusable UI components, and 3-screen onboarding with 6-tab navigation.
Added the verified 15-guide Panchayat knowledge database, 10-category Services Explorer with Smart Service Journey, 10-category Schemes Discovery & non-guarantee Eligibility Finder, Unified Search (synonyms, typo tolerance, English/Tamil/Hindi), Document Readiness Wizard, Letter Generator with PDF export, Document Organizer, Grounded AI Assistant, and Village Issue Reporting.
Replaced the old root `index.tsx` route with the `(tabs)` group and added `docs/PHASES_2_TO_15_SUMMARY.md` plus `__tests__/gramviaCore.test.ts`.
Verified `tsc --noEmit` (0 errors), ESLint (0 errors), Jest (2/2 suites, 11/11 tests passed), and Expo web export (991 modules, 20 route bundles compiled).

### Keylogger Report
`setup/keylogger/Windows/logs/` contains four local session logs from 2026-12-24; newest file is `2026-12-24__14-47-42.log` (84 B) alongside earlier logs (`12-26-35`, `13-00-48`, `13-02-38`).
Log files remain strictly local and gitignored; sensitive input is never copied into this changelog.
Phases 2–15 source code, brand assets, tests, and verification runs were executed directly through the AI coding assistant.

---

## [c11ce28] - 2026-12-24 14:42:34 IST

- **Progression**: `None (Initial Commit)` --> `c11ce28`
- **Old Commit Hash**: `None (Initial Commit)`
- **New Commit Hash**: `c11ce28`
- **Timestamp (IST)**: `2026-12-24 14:42:34 IST`
- **Commit Message**: `chore(init): initialize Gramvia Expo TypeScript project (Phase 1)`

### Progression Summary
Initialized the Gramvia React Native Expo SDK 58 + TypeScript project in `Source-Code/` on a clean `main` branch linked to `Gramvia-app.git`.
Created the full modular folder structure (`src/`, `server/`, `__tests__/`, `docs/`) and configured strict TypeScript, ESLint 9, Prettier 3, Jest 30, Expo Router, and `.env.example` templates.
Added baseline identity constants, design tokens, reusable `InfoBadge`, `WelcomeScreen`, root layout, unit tests, and `docs/PHASE_1_SETUP.md`.
Verified `tsc --noEmit` (0 errors), ESLint (0 errors), Prettier (pass), Jest (3/3 passed), and Expo web export (797 modules bundled).

### Keylogger Report
`setup/keylogger/Windows/logs/` contains three local session logs from 2026-12-24: `2026-12-24__12-26-35.log` (5.8 KB), `2026-12-24__13-00-48.log` (66 B), and newest `2026-12-24__13-02-38.log` (409 B).
The newest log records active window switches between VS Code (`My mobile app`) and Google Chrome during setup between 13:02 and 13:10 IST.
Sensitive browser sign-in keystrokes are intentionally omitted from this changelog; `.log` files remain local and gitignored.
No direct file-edit keystrokes for Phase 1 files appear in the newest log because the scaffolding and verification were performed through the AI coding assistant.

---

## [a2b4a70] - 2026-12-10 23:51:22 IST

- **Progression**: `a46535e` --> `57bde24` --> `a2b4a70`
- **Old Commit Hash**: `a46535e`
- **New Commit Hash**: `a2b4a70`
- **Timestamp (IST)**: `2026-12-10 23:51:22 IST`
- **Commit Message**: `chore(template): single-copy agent layout and 5-step build prompt`

### Progression Summary
Removed the duplicate root .agents/, keylogger/ and .opencode/commands copies so setup/ is the single home for the agent.
Added a root opencode.json that registers the nested skill, loads setup/AGENTS.md and defines /commit from setup/COMMIT_COMMAND.md.
Renamed the app folder SRC/ to Source-Code/ and rewrote PROMPT.md as a five-step build plan with commit checkpoints, screenshots, APK and AAB output.
Deleted the 53.63 MB apk/app-release.apk artifact and repointed setup docs, SKILL.md and update_changelog.py to setup/ paths.

### Keylogger Report
setup/keylogger/Windows/logs/2026-12-10__22-20-26.log (6.8 KB) covers this session in VS Code on application-02.
It records the OpenCode chat asking which files matter, the request to stop duplicating the agent, and the SRC to Source-Code rename.
It also shows edits to PROMPT.md, README.md and COMMIT_COMMAND.md, plus typing /commit.
A newer log, 2026-12-10__23-00-00.log, is empty, and no root keylogger/ logs exist because that folder was removed.

---

## [a46535e] - 2026-12-10 22:34:40 IST

- **Progression**: `None (Initial Commit)` --> `a46535e`
- **Old Commit Hash**: `None (Initial Commit)`
- **New Commit Hash**: `a46535e`
- **Timestamp (IST)**: `2026-12-10 22:34:40 IST`
- **Commit Message**: `first commit on the opencode`

### Progression Summary
Added the commit-progression-changelog-builder skill and the /commit slash command.
Documented the mandatory two-commit changelog workflow in AGENTS.md and PROMPT.md.
Promoted the keylogger to keylogger/ with logs/.gitkeep tracked and binaries/logs ignored.
Captured the initial project template (docs, assets, APK) in the repository's first commit.

### Keylogger Report
keylogger/Windows/logs/ contains only .gitkeep; no promoted-keylogger .log exists for this session.
The active keylogger is klog_main.exe (pid 11636) running from setup/keylogger/Windows/, writing to setup logs.
Its newest log, 2026-12-10__22-20-26.log, records the VS Code edits and git add/commit typing behind this commit.
No root-path keylog matched this commit; start the promoted keylogger/Windows copy to populate that folder.

---
