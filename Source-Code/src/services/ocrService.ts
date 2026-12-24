import type { DocumentCategory } from '@/types/civic';

export interface OcrExtractionResult {
  available: boolean;
  detectedCategory: DocumentCategory;
  snippet: string;
  disclaimer: string;
}

const KEYWORD_CATEGORIES: { pattern: RegExp; category: DocumentCategory }[] = [
  { pattern: /(income|salary|annual)/i, category: 'Income certificate' },
  { pattern: /(community|caste|bc|mbc|sc|st)/i, category: 'Community certificate' },
  { pattern: /(school|college|degree|mark|tc|transfer)/i, category: 'Educational certificate' },
  { pattern: /(address|ration|residence|utility|bill)/i, category: 'Address proof' },
  { pattern: /(voter|id|passport|license|birth)/i, category: 'Identity proof' },
];

export function detectDocumentCategory(labelOrText: string): DocumentCategory {
  for (const rule of KEYWORD_CATEGORIES) {
    if (rule.pattern.test(labelOrText)) {
      return rule.category;
    }
  }
  return 'Supporting application document';
}

export function analyzeDocumentMetadata(label: string, manualNotes: string): OcrExtractionResult {
  const combined = `${label} ${manualNotes}`.trim();
  return {
    available: false,
    detectedCategory: detectDocumentCategory(combined),
    snippet: manualNotes.trim() || 'No automated OCR text engine connected in offline build.',
    disclaimer:
      'OCR and categorization are helper tools only. Gramvia NEVER verifies document authenticity. DigiLocker requires authorized API credentials and explicit user consent.',
  };
}

