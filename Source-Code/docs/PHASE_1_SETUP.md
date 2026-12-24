# Phase 1 — Project Initialization and Development Environment

## Identity

- **Application Name:** Gramvia
- **Tagline:** Your Village. Your Rights. Your Digital Guide.
- **Category:** Government Services / Civic Technology / Digital Governance
- **Application ID (Android / iOS):** `in.gramvia.app`
- **Initial Geographic Focus:** Tamil Nadu, India
- **Future Expansion:** All Indian States and Union Territories
- **Positioning:** Gramvia is a citizen guidance and assistance platform, not a replacement for official government portals.

## Folder Structure

```text
Source-Code/
├── src/
│   ├── app/          # Expo Router routes (_layout.tsx, index.tsx)
│   ├── assets/       # App icons, splash screen, images
│   ├── components/   # Reusable UI components
│   ├── constants/    # App metadata, env wrapper, static pillar definitions
│   ├── data/         # Local verified civic datasets (upcoming phases)
│   ├── hooks/        # Reusable React hooks (upcoming phases)
│   ├── i18n/         # English & Tamil localization (upcoming phases)
│   ├── navigation/   # Navigation helpers and route constants (upcoming phases)
│   ├── screens/      # Screen-level UI components
│   ├── services/     # Storage, API, speech, OCR, location adapters (upcoming phases)
│   ├── store/        # State management (upcoming phases)
│   ├── theme/        # Design system tokens (colors, spacing, radii, typography)
│   ├── types/        # Shared TypeScript definitions
│   └── utils/        # Pure helper utilities
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── validators/
├── __tests__/        # Jest + React Native Testing Library tests
└── docs/             # Phase documentation and architecture notes
```

## Tooling Configured

- **TypeScript:** Strict mode (`strict`, `noUnusedLocals`, `noUnusedParameters`, `noImplicitReturns`, `noFallthroughCasesInSwitch`) with `@/*` path alias.
- **ESLint:** Flat config (`eslint.config.js`) extending `eslint-config-expo/flat`.
- **Prettier:** Consistent formatting (`.prettierrc`, `.prettierignore`).
- **Expo:** `app.json` configured with `expo-router`, typed routes, `in.gramvia.app` package ID, and `gramvia` URL scheme.
- **Environment Variables:** `.env.example` and `server/.env.example` provided; real `.env` files are gitignored.
- **Testing:** Jest configured with `jest-expo` preset (`jest.config.js`) and React Native Testing Library.

## Scripts

- `npm start` — Start Expo dev server
- `npm run android` — Launch on Android emulator/device
- `npm run web` — Launch in web browser
- `npm run typecheck` — Run `tsc --noEmit`
- `npm run lint` — Run ESLint
- `npm run format:check` — Verify Prettier formatting
- `npm run test:ci` — Run Jest test suite in CI mode

## Security & Civic Integrity Commitments

- Never commit `.env` files, API keys, credentials, or signing keys.
- Never store unnecessary Aadhaar, OTP, or banking information.
- Always distinguish **Official Source** records from **General Guidance** and display last-verified dates.
- Never claim official submission, fake tracking statuses, or unverified government integrations.
