import { searchGramvia } from '@/services/searchEngine';
import type { AiChatMessage } from '@/types/civic';

function uid(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
}

export function buildGroundedAiReply(userQuery: string): AiChatMessage {
  const q = userQuery.trim();
  const lower = q.toLowerCase();

  // Safety guard: refuse sensitive personal data requests or fake tracking claims
  if (/(aadhaar|otp|password|bank pin|cvv)/i.test(lower)) {
    return {
      id: uid('ai'),
      role: 'assistant',
      createdAt: new Date().toISOString(),
      text: 'For your safety, please do NOT share Aadhaar numbers, OTPs, passwords, or bank PINs in Gramvia. Only enter sensitive details directly on verified official government portals (.gov.in / .nic.in).',
      references: [
        {
          title: 'Tamil Nadu e-Sevai Official Portal',
          sourceUrl: 'https://www.tnesevai.tn.gov.in/',
          type: 'official',
        },
      ],
      suggestedFollowUps: ['Which documents are needed for certificates?', 'How to check official portals?'],
    };
  }

  if (/(status|track|approved|accepted)\s*(my|the)?\s*(application|complaint|id)?/i.test(lower) && !/how/i.test(lower)) {
    return {
      id: uid('ai'),
      role: 'assistant',
      createdAt: new Date().toISOString(),
      isUncertain: true,
      text: 'Gramvia cannot check live government application statuses or confirm official approvals. Please track your application ONLY on the official portal using the acknowledgement receipt issued when you submitted it (for example, tnesevai.tn.gov.in or cmhelpline.tnega.org).',
      references: [
        {
          title: 'Mudhalvarin Mugavari (CM Helpline)',
          sourceUrl: 'https://cmhelpline.tnega.org/',
          type: 'official',
        },
        {
          title: 'Tamil Nadu e-Sevai Portal',
          sourceUrl: 'https://www.tnesevai.tn.gov.in/',
          type: 'official',
        },
      ],
      recommendedAction: { label: 'Draft a Follow-up Letter', route: '/letters' },
      suggestedFollowUps: ['Help me write a follow-up letter', 'Who handles delayed Panchayat complaints?'],
    };
  }

  // Targeted civic workflow: streetlight / water / drain / road issue
  if (/(streetlight|street light|dark|lamp|broken pipe|water leak|drain|garbage|pothole|road)/i.test(lower)) {
    const category = /(water|pipe|leak)/i.test(lower)
      ? 'Drinking Water'
      : /(drain|garbage|waste|toilet)/i.test(lower)
        ? 'Sanitation / Drainage'
        : /(road|pothole)/i.test(lower)
          ? 'Roads'
          : 'Streetlights';

    return {
      id: uid('ai'),
      role: 'assistant',
      createdAt: new Date().toISOString(),
      text: [
        `1. Issue Category Identified: ${category}.`,
        '2. Responsible Office: Village Panchayat Office first; escalate to BDO or Mudhalvarin Mugavari (cmhelpline.tnega.org) if unresolved.',
        '3. Details to Prepare: Exact ward number, street name, nearest landmark/pole number, and a safe photo if available.',
        '4. Next Step: You can draft a complaint report in Gramvia, then submit it at your local office or official portal and keep the dated receipt.',
      ].join('\n\n'),
      references: [
        {
          title: 'Panchayat Complaints & Follow-up Guide',
          sourceUrl: 'https://cmhelpline.tnega.org/',
          type: 'official',
          id: 'guide-panchayat-complaints',
        },
      ],
      recommendedAction: { label: 'Open Issue Reporter', route: '/issues' },
      suggestedFollowUps: [
        'Write a complaint letter for this issue',
        'How to escalate if not fixed?',
        'What is Gram Sabha?',
      ],
    };
  }

  // Grounded local search across verified guides, services, schemes
  const matches = searchGramvia(q);
  if (matches.length === 0) {
    return {
      id: uid('ai'),
      role: 'assistant',
      createdAt: new Date().toISOString(),
      isUncertain: true,
      text: 'I could not find a verified Gramvia guide that directly matches your question. I do not want to guess government rules, fees, or deadlines. Please try a simpler keyword (such as "birth certificate", "house tax", "water pipe", "pension", or "MGNREGA"), or verify directly with your Village Panchayat / Taluk Office.',
      references: [
        {
          title: 'Government of India myScheme',
          sourceUrl: 'https://www.myscheme.gov.in/',
          type: 'official',
        },
      ],
      recommendedAction: { label: 'Browse All Services', route: '/services' },
      suggestedFollowUps: ['Birth certificate guide', 'Property tax name change', 'MGNREGA job card'],
    };
  }

  const top = matches[0];
  const secondary = matches.slice(1, 3);
  const refs = matches.slice(0, 3).map((m) => ({
    title: m.title,
    type: (m.type === 'example' ? 'guidance' : 'official') as 'official' | 'guidance',
    id: m.id,
  }));

  const textLines = [
    `Based on verified local Gramvia records, "${top.title}" (${top.categoryLabel}) appears most relevant:`,
    top.subtitle,
  ];
  if (secondary.length > 0) {
    textLines.push(
      `Related topics you may find helpful: ${secondary.map((s) => s.title).join(', ')}.`,
    );
  }
  textLines.push(
    'Note: Always confirm current fees, eligibility thresholds, and deadlines on the official portal or at the concerned office.',
  );

  return {
    id: uid('ai'),
    role: 'assistant',
    createdAt: new Date().toISOString(),
    text: textLines.join('\n\n'),
    references: refs,
    recommendedAction: {
      label: `Open ${top.categoryLabel}`,
      route: top.route,
    },
    suggestedFollowUps: [
      `What documents are needed for ${top.title}?`,
      'Check my document readiness',
      'Which office handles this?',
    ],
  };
}

