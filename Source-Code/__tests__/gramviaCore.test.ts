import { PANCHAYAT_GUIDES } from '@/data/panchayatGuides';
import { GOVERNMENT_SCHEMES, matchPotentialSchemes } from '@/data/schemes';
import { GOVERNMENT_SERVICES, SERVICE_CATEGORIES } from '@/data/services';
import { buildGroundedAiReply } from '@/services/aiAssistant';
import { generateLetterText } from '@/services/letterGenerator';
import { analyzeDocumentMetadata, detectDocumentCategory } from '@/services/ocrService';
import { searchGramvia } from '@/services/searchEngine';
import { getVerificationWarning, isContentStale } from '@/utils/verification';

describe('Gramvia Phases 2–15 core logic', () => {
  it('contains all 15 mandatory Panchayat guides with official verification metadata', () => {
    expect(PANCHAYAT_GUIDES.length).toBe(15);
    for (const guide of PANCHAYAT_GUIDES) {
      expect(guide.inSimpleWords.length).toBeGreaterThan(20);
      expect(guide.requiredDocuments.length).toBeGreaterThan(0);
      expect(guide.applicationProcedure.length).toBeGreaterThan(0);
      expect(guide.source.lastVerifiedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(['official', 'guidance']).toContain(guide.source.type);
    }
  });

  it('covers all 10 service categories and 10 scheme categories', () => {
    const serviceCats = new Set(GOVERNMENT_SERVICES.map((s) => s.category));
    for (const cat of SERVICE_CATEGORIES) {
      expect(serviceCats.has(cat)).toBe(true);
    }
    expect(GOVERNMENT_SCHEMES.length).toBe(10);
  });

  it('resolves synonym queries accurately in unified search', () => {
    const baby = searchGramvia('Baby certificate');
    expect(baby.some((r) => r.title.toLowerCase().includes('birth'))).toBe(true);

    const pipe = searchGramvia('Broken pipe');
    expect(pipe.some((r) => r.title.toLowerCase().includes('water'))).toBe(true);

    const pension = searchGramvia('Old people pension');
    expect(pension.some((r) => r.title.toLowerCase().includes('pension'))).toBe(true);
  });

  it('matches Tamil keywords and tolerates minor typos', () => {
    const tamilWater = searchGramvia('குடிநீர்');
    expect(tamilWater.length).toBeGreaterThan(0);

    const typo = searchGramvia('panchyat');
    expect(typo.length).toBeGreaterThan(0);
  });

  it('flags stale verification dates correctly', () => {
    const stale = {
      type: 'official' as const,
      sourceName: 'Test',
      lastVerifiedDate: '2024-01-01',
      reviewCycleDays: 180,
    };
    expect(isContentStale(stale, new Date('2026-12-24T00:00:00Z'))).toBe(true);
    expect(getVerificationWarning(stale, new Date('2026-12-24T00:00:00Z'))).toContain('re-verify');
  });

  it('enforces AI safety against sensitive data and fake status tracking', () => {
    const otpReply = buildGroundedAiReply('Here is my OTP 123456 and Aadhaar');
    expect(otpReply.text.toLowerCase()).toContain('do not share');

    const statusReply = buildGroundedAiReply('Track my application status');
    expect(statusReply.isUncertain).toBe(true);
    expect(statusReply.text.toLowerCase()).toContain('cannot check live');

    const lightReply = buildGroundedAiReply('My village streetlight is not working');
    expect(lightReply.text).toContain('Streetlights');
    expect(lightReply.recommendedAction?.route).toBe('/issues');
  });

  it('generates draft letters with honest non-submission disclaimer', () => {
    const letter = generateLetterText({
      kind: 'complaint',
      applicantName: 'Ravi',
      villageOrWard: 'Ward 4',
      recipientOffice: 'Village Panchayat Secretary',
      subject: 'Water leak',
      details: 'Main road pipe leaking.',
    });
    expect(letter.body).toContain('NOT officially submitted');
    expect(letter.body).toContain('Ravi');
  });

  it('matches potential schemes without crashing and categorizes documents honestly', () => {
    const seniorSchemes = matchPotentialSchemes({
      group: 'senior',
      lowIncome: true,
      housingNeed: false,
    });
    expect(seniorSchemes.some((s) => s.id === 'sch-ignoaps')).toBe(true);

    expect(detectDocumentCategory('Family Income Certificate')).toBe('Income certificate');
    const ocr = analyzeDocumentMetadata('Ration Card', '');
    expect(ocr.disclaimer).toContain('NEVER verifies document authenticity');
  });
});

