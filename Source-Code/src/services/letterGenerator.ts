import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

import type { LetterKind } from '@/types/civic';

export interface LetterInput {
  kind: LetterKind;
  applicantName: string;
  villageOrWard: string;
  recipientOffice: string;
  subject: string;
  details: string;
  referenceNote?: string;
}

export function generateLetterText(input: LetterInput): { subject: string; body: string } {
  const dateStr = new Date().toLocaleDateString('en-IN');
  const applicant = input.applicantName.trim() || '[Your Full Name]';
  const location = input.villageOrWard.trim() || '[Your Village / Ward]';
  const office = input.recipientOffice.trim() || 'The Village Panchayat Secretary';
  const subjectText =
    input.subject.trim() ||
    (input.kind === 'complaint'
      ? 'Request to resolve local civic issue'
      : input.kind === 'follow_up'
        ? 'Follow-up on earlier submitted request'
        : 'Application for civic service guidance');
  const detailText =
    input.details.trim() || '[Write clear details, exact location/landmark, and dates here.]';

  const closing =
    input.kind === 'complaint'
      ? 'I kindly request your office to inspect the matter and take necessary action at the earliest. Please provide a dated acknowledgement receipt.'
      : input.kind === 'follow_up'
        ? `This is a polite follow-up regarding my earlier submission${input.referenceNote ? ` (Official Ref: ${input.referenceNote})` : ''}. I kindly request an update on the current status.`
        : 'I have enclosed/prepared the supporting document copies as required. Kindly guide me on the next steps and provide an acknowledgement receipt.';

  const body = [
    `Date: ${dateStr}`,
    '',
    'From:',
    applicant,
    location,
    '',
    'To:',
    office,
    '',
    `Subject: ${subjectText}`,
    '',
    'Respected Sir / Madam,',
    '',
    detailText,
    '',
    closing,
    '',
    'Thank you.',
    '',
    'Sincerely,',
    applicant,
    location,
    '',
    '---',
    'Draft prepared using Gramvia (citizen guidance tool). This document is NOT officially submitted or accepted until filed at the concerned government office or official portal.',
  ].join('\n');

  return { subject: subjectText, body };
}

export async function exportTextAsPdfAndShare(title: string, bodyText: string): Promise<boolean> {
  try {
    const escapedTitle = title.replace(/[<>&"]/g, '');
    const escapedBody = bodyText
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br/>');

    const html = `
      <html>
        <head>
          <meta charset="utf-8" />
          <style>
            body { font-family: Arial, sans-serif; padding: 32px; color: #132018; line-height: 1.55; }
            h1 { color: #14532D; font-size: 20px; border-bottom: 2px solid #14532D; padding-bottom: 8px; }
            .note { margin-top: 24px; padding: 10px; background: #FEF3C7; border-left: 4px solid #B45309; font-size: 12px; }
          </style>
        </head>
        <body>
          <h1>${escapedTitle}</h1>
          <p>${escapedBody}</p>
          <div class="note">Prepared with Gramvia — Citizen Guidance Platform. Not an official government acknowledgement or submission proof.</div>
        </body>
      </html>
    `;

    const { uri } = await Print.printToFileAsync({ html });
    const canShare = await Sharing.isAvailableAsync();
    if (canShare) {
      await Sharing.shareAsync(uri, { mimeType: 'application/pdf', dialogTitle: title });
    }
    return true;
  } catch {
    return false;
  }
}

