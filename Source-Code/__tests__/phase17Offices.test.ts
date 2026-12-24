import { GOVERNMENT_OFFICES } from '@/data/directory';
import {
  buildDirectionsUrl,
  buildMapSearchUrl,
  calculateHaversineDistanceKm,
  formatDistanceLabel,
  routeSmartOffice,
} from '@/services/officeRouting';

describe('Phase 17 — Government office finder & smart location routing', () => {
  it('covers Gram Panchayat, BDO, District Panchayat, e-Sevai, and relevant facilities without fake coordinates', () => {
    const types = new Set(GOVERNMENT_OFFICES.map((o) => o.officeType));
    expect(types.has('gram_panchayat')).toBe(true);
    expect(types.has('bdo')).toBe(true);
    expect(types.has('district_panchayat')).toBe(true);
    expect(types.has('esevai')).toBe(true);
    expect(types.has('facility')).toBe(true);

    for (const office of GOVERNMENT_OFFICES) {
      expect(office.coordinates).toBeUndefined();
      expect(office.contactGuidance.length).toBeGreaterThan(15);
      expect(office.source.lastVerifiedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it('computes real haversine distance only when coordinates exist and stays honest otherwise', () => {
    const km = calculateHaversineDistanceKm(
      { latitude: 11.0168, longitude: 76.9558 },
      { latitude: 11.051, longitude: 76.993 },
    );
    expect(km).toBeGreaterThan(4);
    expect(km).toBeLessThan(8);

    const honest = formatDistanceLabel({ latitude: 11.0, longitude: 76.9 }, undefined);
    expect(honest.toLowerCase()).toContain('not preloaded');
  });

  it('builds safe map search and directions URLs scoped to district', () => {
    const office = GOVERNMENT_OFFICES[0];
    const searchUrl = buildMapSearchUrl(office, 'Madurai');
    expect(searchUrl).toContain('google.com/maps/search');
    expect(searchUrl).toContain('Madurai');

    const dirUrl = buildDirectionsUrl(office, 'Madurai', 'Tamil Nadu', {
      latitude: 9.9252,
      longitude: 78.1198,
    });
    expect(dirUrl).toContain('google.com/maps/dir');
    expect(dirUrl).toContain('origin=');
  });

  it('routes services smartly and notes urban local body differences', () => {
    const certRoute = routeSmartOffice(
      'srv-community-cert',
      'Salem',
      'Village Panchayat (Grama Panchayat)',
    );
    expect(certRoute.primaryOffice.officeType).toBe('esevai');

    const urbanTaxRoute = routeSmartOffice(
      'srv-property-tax',
      'Chennai',
      'Municipal Corporation (Maanagaratchi)',
    );
    expect(urbanTaxRoute.jurisdictionNotice).toContain('Municipal / Corporation Zonal Office');
  });
});
