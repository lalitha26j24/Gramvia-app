import { exportTextAsPdfAndShare } from '@/services/letterGenerator';
import type {
  FollowUpReminder,
  NotificationPreferences,
  OrganizedDocument,
  SavedChecklist,
  SavedLetterDraft,
  TrackedApplication,
  TrackedApplicationStatus,
  TrackerStatusSource,
  VillageIssueReport,
} from '@/types/civic';

export const TRACKED_STATUS_META: Record<
  TrackedApplicationStatus,
  { label: string; tone: 'neutral' | 'info' | 'primary' | 'warning' | 'success' }
> = {
  preparing: { label: 'Preparing Locally', tone: 'neutral' },
  ready_to_submit: { label: 'Ready to Submit', tone: 'info' },
  manually_submitted: { label: 'Submitted (User-Reported)', tone: 'primary' },
  follow_up_needed: { label: 'Follow-Up Needed', tone: 'warning' },
  completed_local: { label: 'Closed (User-Marked)', tone: 'success' },
};

export function getStatusSourceLabel(source: TrackerStatusSource): string {
  return source === 'verified_official'
    ? 'Verified Official Integration'
    : 'Locally Maintained / Manual';
}

export function getReferenceVerificationLabel(ref: string | undefined, verified: boolean): string {
  if (!ref || !ref.trim()) {
    return 'No official reference number entered';
  }
  return verified
    ? `Official Ref (Verified): ${ref.trim()}`
    : `Official Ref (User-Entered — Unverified): ${ref.trim()}`;
}

export function isValidIsoDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr.trim())) {
    return false;
  }
  const parsed = new Date(`${dateStr.trim()}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return false;
  return parsed.toISOString().slice(0, 10) === dateStr.trim();
}

export function getDaysUntil(isoDate: string, now: Date = new Date()): number | null {
  if (!isValidIsoDate(isoDate)) return null;
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const target = new Date(`${isoDate.trim()}T00:00:00Z`).getTime();
  return Math.round((target - todayUtc) / (1000 * 60 * 60 * 24));
}

export function getReminderUrgency(
  reminder: FollowUpReminder,
  prefs: NotificationPreferences,
  now: Date = new Date(),
): 'done' | 'overdue' | 'due_soon' | 'upcoming' {
  if (reminder.done) return 'done';
  const days = getDaysUntil(reminder.dueDate, now);
  if (days === null) return 'upcoming';
  if (days < 0) return 'overdue';
  if (days <= prefs.reminderDaysBefore) return 'due_soon';
  return 'upcoming';
}

export interface ActivityExportSnapshot {
  citizenName: string;
  locationLabel: string;
  trackedApplications: TrackedApplication[];
  checklists: SavedChecklist[];
  letters: SavedLetterDraft[];
  issues: VillageIssueReport[];
  documents: OrganizedDocument[];
  reminders: FollowUpReminder[];
}

export interface HistoryTimelineEntry {
  id: string;
  timestamp: string;
  kind: 'application' | 'checklist' | 'letter' | 'issue' | 'document' | 'reminder';
  title: string;
  subtitle: string;
  sourceLabel: string;
}

export function buildUnifiedHistory(snapshot: {
  trackedApplications: TrackedApplication[];
  checklists: SavedChecklist[];
  letters: SavedLetterDraft[];
  issues: VillageIssueReport[];
  documents: OrganizedDocument[];
  reminders: FollowUpReminder[];
}): HistoryTimelineEntry[] {
  const entries: HistoryTimelineEntry[] = [];

  for (const app of snapshot.trackedApplications) {
    entries.push({
      id: `hist-app-${app.id}`,
      timestamp: app.updatedAt,
      kind: 'application',
      title: app.title,
      subtitle: `${TRACKED_STATUS_META[app.status].label}${
        app.officialReferenceNumber ? ` • Ref: ${app.officialReferenceNumber}` : ''
      }`,
      sourceLabel: getStatusSourceLabel(app.statusSource),
    });
  }

  for (const cl of snapshot.checklists) {
    const readyCount = cl.items.filter((i) => i.ready).length;
    entries.push({
      id: `hist-cl-${cl.id}`,
      timestamp: cl.updatedAt,
      kind: 'checklist',
      title: `Checklist: ${cl.serviceName}`,
      subtitle: `${readyCount}/${cl.items.length} documents marked ready`,
      sourceLabel: 'Locally Maintained / Manual',
    });
  }

  for (const lt of snapshot.letters) {
    entries.push({
      id: `hist-lt-${lt.id}`,
      timestamp: lt.updatedAt,
      kind: 'letter',
      title: `Letter Draft: ${lt.subject}`,
      subtitle: `Type: ${lt.kind} • To: ${lt.recipientOffice}`,
      sourceLabel: 'Locally Saved Draft',
    });
  }

  for (const iss of snapshot.issues) {
    const statusLabel =
      iss.status === 'submitted_to_government'
        ? 'Officially Submitted'
        : iss.status === 'sent_to_gramvia_backend'
          ? 'Sent to Gramvia Backend'
          : 'Locally Saved Draft';
    entries.push({
      id: `hist-iss-${iss.id}`,
      timestamp: iss.createdAt,
      kind: 'issue',
      title: `Issue: ${iss.title}`,
      subtitle: `${statusLabel} • Local ID: ${iss.localReferenceId}`,
      sourceLabel:
        iss.status === 'submitted_to_government'
          ? 'Verified Official Integration'
          : 'Gramvia Local / Backend Record',
    });
  }

  for (const doc of snapshot.documents) {
    entries.push({
      id: `hist-doc-${doc.id}`,
      timestamp: doc.addedAt,
      kind: 'document',
      title: `Document: ${doc.label}`,
      subtitle: `Category: ${doc.category}`,
      sourceLabel: 'Locally Organized Copy',
    });
  }

  for (const rem of snapshot.reminders) {
    entries.push({
      id: `hist-rem-${rem.id}`,
      timestamp: rem.createdAt,
      kind: 'reminder',
      title: `Reminder: ${rem.title}`,
      subtitle: `Due: ${rem.dueDate} • ${rem.done ? 'Completed' : 'Pending'}`,
      sourceLabel: 'Locally Maintained / Manual',
    });
  }

  return entries.sort((a, b) => (a.timestamp < b.timestamp ? 1 : a.timestamp > b.timestamp ? -1 : 0));
}

export function buildActivityExportText(snapshot: ActivityExportSnapshot): string {
  const lines: string[] = [
    'GRAMVIA — PERSONAL ACTIVITY & TRACKING RECORD',
    `Exported: ${new Date().toLocaleString('en-IN')}`,
    `Profile: ${snapshot.citizenName} (${snapshot.locationLabel})`,
    '',
    'IMPORTANT DISCLAIMER:',
    'Statuses marked "Locally Maintained / Manual" or "User-Entered — Unverified" are NOT verified by government portals. Only official portals confirm final approval or status.',
    '',
    `--- PREPARED & TRACKED APPLICATIONS (${snapshot.trackedApplications.length}) ---`,
  ];

  if (snapshot.trackedApplications.length === 0) {
    lines.push('None recorded.');
  } else {
    for (const app of snapshot.trackedApplications) {
      lines.push(
        `• ${app.title} [${app.serviceName}]`,
        `  Office: ${app.responsibleOffice}`,
        `  Status: ${TRACKED_STATUS_META[app.status].label} (${getStatusSourceLabel(app.statusSource)})`,
        `  ${getReferenceVerificationLabel(app.officialReferenceNumber, app.referenceIsVerified)}`,
        `  Follow-up Date: ${app.followUpDate ?? 'Not set'}`,
        `  Notes: ${app.followUpNotes || 'None'}`,
        `  Timeline Events: ${app.timeline.length}`,
      );
    }
  }

  lines.push('', `--- PENDING & SAVED REMINDERS (${snapshot.reminders.length}) ---`);
  if (snapshot.reminders.length === 0) {
    lines.push('None recorded.');
  } else {
    for (const r of snapshot.reminders) {
      lines.push(`• [${r.done ? 'DONE' : 'PENDING'}] ${r.title} (Due: ${r.dueDate})`);
    }
  }

  lines.push('', `--- SAVED CHECKLISTS (${snapshot.checklists.length}) ---`);
  for (const cl of snapshot.checklists) {
    const ready = cl.items.filter((i) => i.ready).length;
    lines.push(`• ${cl.serviceName} — ${ready}/${cl.items.length} ready`);
  }

  lines.push('', `--- COMPLAINT DRAFTS & ISSUES (${snapshot.issues.length}) ---`);
  for (const iss of snapshot.issues) {
    lines.push(`• ${iss.title} (${iss.category}) — ${iss.status} — Local ID: ${iss.localReferenceId}`);
  }

  lines.push('', `--- PREPARED LETTERS (${snapshot.letters.length}) ---`);
  for (const lt of snapshot.letters) {
    lines.push(`• [${lt.kind}] ${lt.subject} -> ${lt.recipientOffice}`);
  }

  lines.push('', `--- LOCAL DOCUMENTS ORGANIZED (${snapshot.documents.length}) ---`);
  for (const doc of snapshot.documents) {
    lines.push(`• ${doc.label} (${doc.category})`);
  }

  return lines.join('\n');
}

export async function exportActivityReportAsPdf(
  snapshot: ActivityExportSnapshot,
): Promise<boolean> {
  const reportText = buildActivityExportText(snapshot);
  return exportTextAsPdfAndShare('Gramvia Activity & Follow-up Record', reportText);
}
