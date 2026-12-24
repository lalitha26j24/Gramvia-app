import { GLOSSARY_ITEMS, GOVERNMENT_OFFICES } from '@/data/directory';
import { PANCHAYAT_GUIDES } from '@/data/panchayatGuides';
import { GOVERNMENT_SCHEMES } from '@/data/schemes';
import { GOVERNMENT_SERVICES } from '@/data/services';

export type SearchResultType =
  | 'guide'
  | 'service'
  | 'scheme'
  | 'document'
  | 'office'
  | 'glossary'
  | 'faq'
  | 'example';

export interface UnifiedSearchResult {
  id: string;
  type: SearchResultType;
  title: string;
  subtitle: string;
  route: string;
  score: number;
  categoryLabel: string;
}

const SYNONYM_MAP: Record<string, string[]> = {
  baby: ['birth', 'child', 'newborn', 'infant'],
  kid: ['birth', 'child', 'student', 'school'],
  pipe: ['water', 'leak', 'broken pipe', 'tap', 'drinking water'],
  leak: ['water', 'pipe', 'repair'],
  old: ['senior', 'elderly', 'pension', 'old age'],
  elder: ['senior', 'pension', 'old age'],
  elderly: ['senior', 'pension', 'old age'],
  trash: ['garbage', 'waste', 'sanitation'],
  gutter: ['drain', 'drainage', 'sanitation'],
  light: ['streetlight', 'lamp', 'infrastructure'],
  lamp: ['streetlight', 'dark'],
  house: ['property', 'building', 'housing', 'pmay'],
  tax: ['property tax', 'house tax'],
  work: ['mgnrega', 'job card', 'employment', '100 day'],
  job: ['mgnrega', 'employment'],
  caste: ['community', 'certificate'],
  land: ['patta', 'chitta', 'ownership'],
  complaint: ['grievance', 'report', 'follow up'],
  பிறப்பு: ['birth', 'baby'],
  குடிநீர்: ['water', 'pipe'],
  முதியோர்: ['pension', 'senior'],
  வீட்டு: ['house tax', 'property'],
  पुस्तक: ['education', 'student'],
  पानी: ['water', 'pipe'],
  पेंशन: ['pension', 'senior'],
};

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const matrix: number[][] = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 0; j <= b.length; j += 1) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost,
      );
    }
  }
  return matrix[a.length][b.length];
}

function expandTerms(rawQuery: string): string[] {
  const normalized = rawQuery.trim().toLowerCase();
  if (!normalized) return [];
  const words = normalized.split(/\s+/).filter(Boolean);
  const expanded = new Set<string>([normalized, ...words]);

  for (const w of words) {
    const syns = SYNONYM_MAP[w];
    if (syns) {
      syns.forEach((s) => expanded.add(s.toLowerCase()));
    }
  }
  return Array.from(expanded);
}

function computeScore(queryTerms: string[], fields: string[]): number {
  const haystack = fields.join(' ').toLowerCase();
  const tokens = haystack.split(/[^a-z0-9\u0B80-\u0BFF\u0900-\u097F]+/).filter(Boolean);
  let score = 0;

  for (const term of queryTerms) {
    if (haystack.includes(term)) {
      score += term.includes(' ') ? 8 : 5;
      continue;
    }
    if (term.length >= 4) {
      const close = tokens.some((tok) => Math.abs(tok.length - term.length) <= 1 && levenshtein(tok, term) <= 1);
      if (close) {
        score += 3;
      }
    }
  }
  return score;
}

export function searchGramvia(
  rawQuery: string,
  filterType: SearchResultType | 'all' = 'all',
): UnifiedSearchResult[] {
  const terms = expandTerms(rawQuery);
  if (terms.length === 0) return [];

  const results: UnifiedSearchResult[] = [];

  for (const g of PANCHAYAT_GUIDES) {
    if (filterType === 'all' || filterType === 'guide') {
      const score = computeScore(terms, [g.topicName, g.topicNameTa, g.topicNameHi, g.summary, g.inSimpleWords, ...g.keywords]);
      if (score > 0) {
        results.push({
          id: `guide:${g.id}`,
          type: 'guide',
          title: g.topicName,
          subtitle: g.summary,
          route: `/guide/${g.id}`,
          score: score + 1,
          categoryLabel: 'Guide',
        });
      }
    }
    if (filterType === 'all' || filterType === 'example') {
      const exScore = computeScore(terms, [g.realLifeScenario.title, g.realLifeScenario.situation, g.topicName]);
      if (exScore > 4) {
        results.push({
          id: `example:${g.id}`,
          type: 'example',
          title: g.realLifeScenario.title,
          subtitle: g.realLifeScenario.situation,
          route: `/guide/${g.id}`,
          score: exScore - 1,
          categoryLabel: 'Example',
        });
      }
    }
  }

  for (const s of GOVERNMENT_SERVICES) {
    if (filterType === 'all' || filterType === 'service') {
      const score = computeScore(terms, [s.name, s.nameTa, s.nameHi, s.overview, s.category, ...s.keywords]);
      if (score > 0) {
        results.push({
          id: `service:${s.id}`,
          type: 'service',
          title: s.name,
          subtitle: s.overview,
          route: `/service/${s.id}`,
          score: score + 2,
          categoryLabel: s.category,
        });
      }
    }
    if (filterType === 'all' || filterType === 'document') {
      const docScore = computeScore(terms, s.documents);
      if (docScore > 0) {
        results.push({
          id: `doc:${s.id}`,
          type: 'document',
          title: `${s.name} — Documents Checklist`,
          subtitle: s.documents.slice(0, 2).join(', '),
          route: `/readiness?serviceId=${s.id}`,
          score: docScore,
          categoryLabel: 'Documents',
        });
      }
    }
    if (filterType === 'all' || filterType === 'faq') {
      for (const [idx, faq] of s.faqs.entries()) {
        const fScore = computeScore(terms, [faq.question, faq.answer]);
        if (fScore > 3) {
          results.push({
            id: `faq:${s.id}:${idx}`,
            type: 'faq',
            title: faq.question,
            subtitle: faq.answer,
            route: `/service/${s.id}`,
            score: fScore - 1,
            categoryLabel: 'FAQ',
          });
        }
      }
    }
  }

  if (filterType === 'all' || filterType === 'scheme') {
    for (const sc of GOVERNMENT_SCHEMES) {
      const score = computeScore(terms, [sc.name, sc.nameTa, sc.nameHi, sc.description, sc.category, ...sc.keywords]);
      if (score > 0) {
        results.push({
          id: `scheme:${sc.id}`,
          type: 'scheme',
          title: sc.name,
          subtitle: sc.description,
          route: '/schemes',
          score: score + 1,
          categoryLabel: sc.category,
        });
      }
    }
  }

  if (filterType === 'all' || filterType === 'office') {
    for (const o of GOVERNMENT_OFFICES) {
      const score = computeScore(terms, [o.name, o.level, ...o.handles]);
      if (score > 0) {
        results.push({
          id: `office:${o.id}`,
          type: 'office',
          title: o.name,
          subtitle: o.handles[0] ?? o.level,
          route: '/offices',
          score,
          categoryLabel: 'Office',
        });
      }
    }
  }

  if (filterType === 'all' || filterType === 'glossary') {
    for (const item of GLOSSARY_ITEMS) {
      const score = computeScore(terms, [item.term, item.termTa, item.meaning]);
      if (score > 0) {
        results.push({
          id: `glossary:${item.id}`,
          type: 'glossary',
          title: `${item.term} (${item.termTa})`,
          subtitle: item.meaning,
          route: '/search',
          score,
          categoryLabel: 'Glossary',
        });
      }
    }
  }

  return results.sort((a, b) => b.score - a.score).slice(0, 30);
}

export const SEARCH_SUGGESTIONS: readonly string[] = [
  'Baby certificate',
  'Broken pipe',
  'Old people pension',
  'House tax',
  'MGNREGA job card',
  'Community certificate',
  'Gram Sabha',
  'Streetlight repair',
];

