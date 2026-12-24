# Phase 16 — Application Tracking, Notifications, and Follow-Ups

## What Was Built

- **Personal Activity & Tracking Data Model** (`src/types/civic.ts`)
  - `TrackedApplication`, `StatusTimelineEvent`, `TrackedApplicationStatus`, `TrackerStatusSource` (`local_manual` vs `verified_official`).
  - `FollowUpReminder`, `ReminderCategory`, and `NotificationPreferences`.
- **Tracker Service Helpers** (`src/services/activityTracker.ts`)
  - Explicit verification labeling helpers (`getStatusSourceLabel`, `getReferenceVerificationLabel`).
  - Strict `YYYY-MM-DD` date validation and reminder urgency calculation (`overdue`, `due_soon`, `upcoming`, `done`).
  - Unified chronological history builder (`buildUnifiedHistory`).
  - Printable/shareable export text & PDF report generator (`buildActivityExportText`, `exportActivityReportAsPdf`).
- **Offline Persistence** (`src/store/AppContext.tsx`)
  - Persists `trackedApplications`, `reminders`, and `notificationPrefs` in `AsyncStorage` with backward-compatible hydration defaults.
- **Personal Activity Tracker UI** (`src/app/(tabs)/activity.tsx`)
  - Sub-sections: **Overview**, **Apps**, **Reminders**, **History**, and **Alerts**.
  - Tracks prepared applications, saved checklists, complaint drafts, submitted Gramvia/official reports, user-entered official reference numbers, and follow-up dates.
  - Provides per-application status timeline, manual status switcher, follow-up notes, reference updater, pending reminders with overdue/due-soon badges, notification preferences, unified history log, and Copy/PDF export.

## Integrity Rules Enforced

- All user-entered reference numbers are explicitly labeled **"User-Entered — Unverified"**.
- All locally maintained statuses are explicitly labeled **"Locally Maintained / Manual"**.
- Verified official statuses appear only when confirmed by an authorized government integration (`statusSource === 'verified_official'`).
- Remote server push notifications are clearly noted as requiring authorized integration; local offline in-app reminders are active immediately.
