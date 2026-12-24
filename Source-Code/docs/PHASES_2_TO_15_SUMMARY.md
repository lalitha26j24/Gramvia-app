# Gramvia — Phases 2 to 15 Implementation Summary

## Implemented Modules

- **Phase 2 — Design System & Branding:** Deep green (`#14532D`), navy blue (`#16325C`), warm white (`#FAF9F5`) palette; Light / Dark / High-Contrast themes; adjustable text scale; custom `GramviaLogo` SVG + generated PNG brand assets (`icon.png`, `splash-icon.png`, `android-icon-foreground.png`, `favicon.png`); reusable components (`AppText`, `AppButton`, `AppCard`, `AppInput`, `AppHeader`, `BottomNavigation`, `SectionHeader`, `StatusBadge`, `InfoCallout`, `LoadingScreen`, `EmptyState`, `ErrorState`, `SourceMetaCard`, `ReadAloudBar`).
- **Phase 3 — Navigation, Profiles & Onboarding:** 6 main tabs (`Home`, `Services`, `AI Guide`, `Issues`, `Activity`, `Profile`), 3-screen onboarding, language/text-size/theme preferences, all 38 Tamil Nadu districts, local body types, guest access, optional local profile, and family assistance mode.
- **Phase 4 — Panchayat Knowledge Database:** 15 structured guides with official source URLs, last-verified dates, `official` vs `guidance` badges, and content expiry warnings.
- **Phase 5 — Intelligent Home Dashboard:** Welcome card, universal search trigger, quick civic action grid, Continue Where You Left Off, frequent services, nearby offices, recent guides, saved checklists, citizen awareness tip, verified notices, and village development highlights.
- **Phase 6 — Government Services Explorer:** 10 service categories, detailed service screens with FAQs and official links, and Smart Service Journey problem picker.
- **Phase 7 — Interactive Guides:** All 10 structured guide sections, interactive step-tracking checklist, real-life scenarios, sample applications, rejection reasons, related services, and read-aloud bar.
- **Phase 8 — Advanced Search:** Unified search across guides, services, schemes, documents, offices, glossary, FAQs, and examples with synonym expansion, typo tolerance (Levenshtein), category filters, suggestions, recent searches, and English/Tamil/Hindi keywords.
- **Phase 9 — Document Readiness Finder:** Interactive checklist wizard with percentage preparation score (clearly labeled as preparation only, not eligibility or approval) and offline persistence.
- **Phase 10 — Letter Generator:** Editable application, complaint, and follow-up letter drafts with copy, save, and PDF export/share (`expo-print` + `expo-sharing`).
- **Phase 11 — Government Schemes:** 10 scheme categories with verified official websites and simple non-guarantee eligibility finder.
- **Phase 12 — Gramvia AI Guide:** Grounded conversational assistant using local verified data, refusing OTP/Aadhaar/bank details, refusing fake live tracking claims, supporting follow-up prompts, read-aloud, and flagging incorrect answers.
- **Phase 13 — Multilingual & Voice Assistance:** English, Tamil, and Hindi localization with `expo-speech` play/pause/stop/speed controls and graceful text fallbacks. BHASHINI API integration is noted as requiring authorized credentials.
- **Phase 14 — Document Organizer:** Permission-gated camera/gallery capture, categorization, manual notes, deletion, and honest OCR/DigiLocker disclaimers (OCR never claims authenticity).
- **Phase 15 — Village Issue Reporting:** 8 categories, camera/gallery/location permissions, offline draft saving, local reference IDs (`GV-DRAFT-...`), duplicate detection, status differentiation (local draft vs backend vs officially submitted), CM Helpline official link, and follow-up letter link.

## Verification

Run inside `Source-Code/`:
- `npx tsc --noEmit`
- `npx eslint .`
- `npx jest --ci --watchAll=false`
- `EXPO_NO_TELEMETRY=1 npx expo export --platform web --output-dir dist`

