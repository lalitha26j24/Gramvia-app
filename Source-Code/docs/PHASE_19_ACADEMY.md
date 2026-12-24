# Phase 19 — Civic Learning, Citizen Rights, and Digital Seva Academy

## What Was Built

- **Learning Modules (`src/data/academy.ts`)**: All 8 modules with read-aloud support, completion toggles, and official links:
  1. Panchayat Responsibilities
  2. Gram Sabha Participation
  3. Citizen Rights & RTI
  4. Government Schemes Awareness
  5. Application Procedures
  6. Public Grievance Procedures
  7. Digital Government Service Usage
  8. Online Safety & Fraud Awareness
- **Quiz Engine (`src/services/academyEngine.ts`, `src/data/academy.ts`)**:
  - 12 questions spanning `mcq`, `true_false`, and `scenario` formats covering every module.
  - Topic-specific quizzes and Mixed Quiz mode.
  - Immediate explanation feedback, persisted score history (`quizAttempts`), and topic mastery tiers (`Not Started`, `Beginner`, `Learning`, `Proficient`, `Mastered`).
- **Digital Seva Academy (`src/data/academy.ts`)**:
  - Guided instructions, safety reminders, and official HTTPS destination links for **UMANG**, **Tamil Nadu e-Sevai**, **DigiLocker**, **MyGov**, **CPGRAMS**, **Mudhalvarin Mugavari (CM Helpline)**, and **eGramSwaraj**.
- **Dedicated Screen (`src/app/academy.tsx`)** — registered in `src/app/_layout.tsx` and linked from `src/app/(tabs)/index.tsx`.
- **Offline Persistence (`src/store/AppContext.tsx`)**: Stores `completedModuleIds` and `quizAttempts`.

## Safety & Integrity Rules Enforced

- Never copies protected government logins, OTP flows, or transactions.
- Links directly to official `.gov.in` / `.tnega.org` destinations.
