import {
  DEVELOPMENT_CATEGORIES,
  DEVELOPMENT_TERM_GLOSSARY,
  GRAM_SABHA_AGENDA_GUIDE,
  GRAM_SABHA_PARTICIPATION_STEPS,
  PUBLIC_DEVELOPMENT_PLANS,
  sanitizeAreaForPublicMap,
} from '@/data/villageDevelopment';

describe('Phase 18 — Village development explorer & Gram Sabha companion', () => {
  it('covers all 6 development categories with official source links and no fabricated amounts', () => {
    const cats = new Set(PUBLIC_DEVELOPMENT_PLANS.map((p) => p.category));
    for (const c of DEVELOPMENT_CATEGORIES) {
      expect(cats.has(c)).toBe(true);
    }

    for (const plan of PUBLIC_DEVELOPMENT_PLANS) {
      expect(plan.officialPortalUrl).toMatch(/^https:\/\//);
      expect(plan.lastUpdatedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(plan.financialInfoNote.toLowerCase()).not.toContain('₹');
    }
  });

  it('includes plain-language civic glossary, Gram Sabha agenda guide, and participation steps', () => {
    expect(DEVELOPMENT_TERM_GLOSSARY.length).toBeGreaterThanOrEqual(5);
    expect(GRAM_SABHA_AGENDA_GUIDE.length).toBeGreaterThanOrEqual(4);
    expect(GRAM_SABHA_PARTICIPATION_STEPS.length).toBeGreaterThanOrEqual(5);
  });

  it('strips exact GPS coordinates when displaying general areas on the Village Issue Map', () => {
    const masked = sanitizeAreaForPublicMap('Coimbatore — Ward 4 (11.01682, 76.95583)');
    expect(masked).not.toContain('11.01682');
    expect(masked).not.toContain('76.95583');
    expect(masked).toContain('Ward 4');

    expect(sanitizeAreaForPublicMap('  ')).toBe('General Panchayat Area');
  });
});
