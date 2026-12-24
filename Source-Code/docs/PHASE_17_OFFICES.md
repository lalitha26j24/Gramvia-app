# Phase 17 — Government Office Finder and Smart Location Routing

## What Was Built

- **Extended Office Directory (`src/data/directory.ts`, `src/types/civic.ts`)**
  - Covers **Gram Panchayat Office**, **Block Development Office (BDO)**, **District Panchayat Office (DRDA)**, **Tamil Nadu e-Sevai Centre**, **Taluk Office (Revenue)**, **Birth & Death Registration Portal / Registrar (CRSTN)**, **Block Agriculture Extension Centre**, **Primary Health Centre (PHC)**, and **District Collectorate / Mudhalvarin Mugavari**.
  - Every record includes honest `contactGuidance`, `addressGuidance`, `handles` (available services), `serviceIds`, `verifiedHoursStatus` (`online_24x7` or `verify_locally`), `officialPortalUrl`, `mapQueryKeyword`, and `source` verification metadata.
- **Smart Office Routing Service (`src/services/officeRouting.ts`)**
  - `calculateHaversineDistanceKm` and `formatDistanceLabel` compute straight-line distance only when both user GPS and verified office coordinates exist; otherwise displays an honest message to verify via Map Search.
  - `buildMapSearchUrl` and `buildDirectionsUrl` generate safe district-scoped Google Maps search and navigation links (using optional GPS origin if granted).
  - `routeSmartOffice(serviceId, district, localBody)` recommends primary and secondary/escalation offices based on service authority metadata, district, and rural vs. urban local body selection.
- **Office Finder Screen (`src/app/offices.tsx`)**
  - Two modes: **Smart Office Router** and **All Offices Directory** with facility-type filter chips.
  - Manual selection for all 38 Tamil Nadu districts and 4 local body types, plus permission-gated optional GPS origin capture.

## Integrity Rules Enforced

- Zero fabricated phone numbers, emails, street addresses, ward boundaries, or building GPS coordinates.
- Urban local body selection explicitly notes to check Municipal / Corporation zonal offices instead of rural Gram Panchayat offices.
