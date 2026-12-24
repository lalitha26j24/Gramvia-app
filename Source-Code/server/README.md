# Gramvia Backend (`server/`)

This directory holds the planned Node.js + Express.js + MongoDB REST API backend for Gramvia.

## Structure

- `config/` — Environment loading and database configuration.
- `controllers/` — Request handlers for API endpoints.
- `middleware/` — Authentication (JWT), RBAC, error handling, and request logging.
- `models/` — MongoDB / Mongoose schemas.
- `routes/` — Express route definitions (`/api/v1/*`).
- `services/` — Business logic and external integration adapters.
- `validators/` — Request payload and parameter validation schemas.

## Environment

Copy `server/.env.example` to `server/.env` and configure values locally. Never commit real secrets.
