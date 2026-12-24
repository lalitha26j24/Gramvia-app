import {
  buildActivityExportText,
  buildUnifiedHistory,
  getReferenceVerificationLabel,
  getReminderUrgency,
  getStatusSourceLabel,
  isValidIsoDate,
} from '@/services/activityTracker';
import type { FollowUpReminder, NotificationPreferences, TrackedApplication } from '@/types/civic';

describe('Phase 16 — Application tracking, notifications & follow-ups', () => {
  const defaultPrefs: NotificationPreferences = {
    followUpRemindersEnabled: true,
    checklistRemindersEnabled: true,
    gramSabhaAlertsEnabled: true,
    reminderDaysBefore: 3,
  };

  it('clearly distinguishes locally maintained statuses from verified official statuses', () => {
    expect(getStatusSourceLabel('local_manual')).toContain('Manual');
    expect(getStatusSourceLabel('verified_official')).toContain('Verified');
    expect(getReferenceVerificationLabel('TN-12345', false)).toContain('Unverified');
    expect(getReferenceVerificationLabel('TN-12345', true)).toContain('Verified');
    expect(getReferenceVerificationLabel('', false)).toContain('No official reference');
  });

  it('validates ISO follow-up dates strictly', () => {
    expect(isValidIsoDate('2026-12-31')).toBe(true);
    expect(isValidIsoDate('2026-02-30')).toBe(false);
    expect(isValidIsoDate('31-12-2026')).toBe(false);
  });

  it('computes overdue, due-soon, upcoming, and done reminder states accurately', () => {
    const now = new Date('2026-12-24T00:00:00Z');
    const mk = (dueDate: string, done = false): FollowUpReminder => ({
      id: dueDate,
      title: 'Check office',
      dueDate,
      category: 'application',
      done,
      createdAt: now.toISOString(),
    });

    expect(getReminderUrgency(mk('2026-12-20'), defaultPrefs, now)).toBe('overdue');
    expect(getReminderUrgency(mk('2026-12-26'), defaultPrefs, now)).toBe('due_soon');
    expect(getReminderUrgency(mk('2027-01-10'), defaultPrefs, now)).toBe('upcoming');
    expect(getReminderUrgency(mk('2026-12-20', true), defaultPrefs, now)).toBe('done');
  });

  it('builds chronological unified history and honest export text', () => {
    const sampleApp: TrackedApplication = {
      id: 'app-1',
      title: 'Income Certificate',
      serviceName: 'Income Certificate',
      responsibleOffice: 'Taluk Office',
      officialReferenceNumber: 'REF-9988',
      referenceIsVerified: false,
      status: 'manually_submitted',
      statusSource: 'local_manual',
      followUpDate: '2026-12-30',
      followUpNotes: 'Carry receipt copy',
      timeline: [
        {
          id: 'ev-1',
          date: '2026-12-24T10:00:00Z',
          label: 'Added manually',
          source: 'local_manual',
        },
      ],
      createdAt: '2026-12-24T10:00:00Z',
      updatedAt: '2026-12-24T10:00:00Z',
    };

    const history = buildUnifiedHistory({
      trackedApplications: [sampleApp],
      checklists: [],
      letters: [],
      issues: [],
      documents: [],
      reminders: [],
    });
    expect(history).toHaveLength(1);
    expect(history[0].sourceLabel).toContain('Manual');

    const exported = buildActivityExportText({
      citizenName: 'Citizen Guest',
      locationLabel: 'Coimbatore, Village Panchayat',
      trackedApplications: [sampleApp],
      checklists: [],
      letters: [],
      issues: [],
      documents: [],
      reminders: [],
    });
    expect(exported).toContain('User-Entered — Unverified');
    expect(exported).toContain('NOT verified by government portals');
    expect(exported).toContain('REF-9988');
  });
});
