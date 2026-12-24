import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
  AppText,
  EmptyState,
  InfoCallout,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { PANCHAYAT_GUIDES } from '@/data/panchayatGuides';
import {
  TRACKED_STATUS_META,
  buildActivityExportText,
  buildUnifiedHistory,
  exportActivityReportAsPdf,
  getReferenceVerificationLabel,
  getReminderUrgency,
  getStatusSourceLabel,
  isValidIsoDate,
} from '@/services/activityTracker';
import { useAppStore } from '@/store/AppContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';
import type {
  FollowUpReminder,
  ReminderCategory,
  TrackedApplication,
  TrackedApplicationStatus,
} from '@/types/civic';

type ActivitySection = 'overview' | 'applications' | 'reminders' | 'history' | 'preferences';

const SECTIONS: readonly { key: ActivitySection; label: string }[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'applications', label: 'Apps' },
  { key: 'reminders', label: 'Reminders' },
  { key: 'history', label: 'History' },
  { key: 'preferences', label: 'Alerts' },
];

const STATUS_OPTIONS: readonly TrackedApplicationStatus[] = [
  'preparing',
  'ready_to_submit',
  'manually_submitted',
  'follow_up_needed',
  'completed_local',
];

const REMINDER_CATEGORIES: readonly ReminderCategory[] = [
  'application',
  'complaint',
  'checklist',
  'other',
];

const LEAD_DAY_OPTIONS: readonly (0 | 1 | 3 | 7)[] = [0, 1, 3, 7];

function makeId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

function getDefaultFollowUpDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 7);
  return d.toISOString().slice(0, 10);
}

export default function ActivityScreen() {
  const { colors } = useAppTheme();
  const {
    profile,
    checklists,
    deleteChecklist,
    letters,
    deleteLetter,
    documents,
    issues,
    recentGuideIds,
    trackedApplications,
    addTrackedApplication,
    updateTrackedApplication,
    deleteTrackedApplication,
    reminders,
    addReminder,
    toggleReminderDone,
    deleteReminder,
    notificationPrefs,
    updateNotificationPrefs,
  } = useAppStore();

  const [section, setSection] = useState<ActivitySection>('overview');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Add application tracker form
  const [appTitle, setAppTitle] = useState('');
  const [appService, setAppService] = useState('');
  const [appOffice, setAppOffice] = useState('Village Panchayat Office');
  const [appOfficialRef, setAppOfficialRef] = useState('');
  const [appFollowUpDate, setAppFollowUpDate] = useState(getDefaultFollowUpDate);
  const [appNotes, setAppNotes] = useState('');

  // Quick note editing per tracked app
  const [noteInputs, setNoteInputs] = useState<Record<string, string>>({});
  const [refInputs, setRefInputs] = useState<Record<string, string>>({});

  // Add reminder form
  const [remTitle, setRemTitle] = useState('');
  const [remDueDate, setRemDueDate] = useState(getDefaultFollowUpDate);
  const [remCategory, setRemCategory] = useState<ReminderCategory>('application');
  const [remNote, setRemNote] = useState('');

  const recentGuides = recentGuideIds
    .map((id) => PANCHAYAT_GUIDES.find((g) => g.id === id))
    .filter((g): g is (typeof PANCHAYAT_GUIDES)[number] => Boolean(g));

  const pendingReminders = useMemo(() => reminders.filter((r) => !r.done), [reminders]);
  const gramviaBackendOrOfficialIssues = useMemo(
    () =>
      issues.filter(
        (i) => i.status === 'sent_to_gramvia_backend' || i.status === 'submitted_to_government',
      ),
    [issues],
  );
  const complaintDrafts = useMemo(
    () => issues.filter((i) => i.status === 'local_draft'),
    [issues],
  );

  const history = useMemo(
    () =>
      buildUnifiedHistory({
        trackedApplications,
        checklists,
        letters,
        issues,
        documents,
        reminders,
      }),
    [trackedApplications, checklists, letters, issues, documents, reminders],
  );

  const exportSnapshot = useMemo(
    () => ({
      citizenName: profile.displayName,
      locationLabel: `${profile.district}, ${profile.localBody}`,
      trackedApplications,
      checklists,
      letters,
      issues,
      documents,
      reminders,
    }),
    [profile, trackedApplications, checklists, letters, issues, documents, reminders],
  );

  const handleAddApplication = () => {
    if (!appTitle.trim()) {
      setFormError('Please enter a short title for the application you want to track.');
      return;
    }
    if (appFollowUpDate.trim() && !isValidIsoDate(appFollowUpDate)) {
      setFormError('Follow-up date must use YYYY-MM-DD format (e.g., 2026-12-31).');
      return;
    }

    const now = new Date().toISOString();
    const record: TrackedApplication = {
      id: makeId('app'),
      title: appTitle.trim(),
      serviceName: appService.trim() || 'General Civic Service',
      responsibleOffice: appOffice.trim() || 'Local Government Office',
      officialReferenceNumber: appOfficialRef.trim() || undefined,
      referenceIsVerified: false,
      status: appOfficialRef.trim() ? 'manually_submitted' : 'preparing',
      statusSource: 'local_manual',
      followUpDate: appFollowUpDate.trim() || undefined,
      followUpNotes: appNotes.trim(),
      timeline: [
        {
          id: makeId('ev'),
          date: now,
          label: appOfficialRef.trim()
            ? 'Application added with user-entered official reference (unverified)'
            : 'Prepared application tracker created locally',
          note: appNotes.trim() || undefined,
          source: 'local_manual',
        },
      ],
      createdAt: now,
      updatedAt: now,
    };

    addTrackedApplication(record);
    if (appFollowUpDate.trim() && notificationPrefs.followUpRemindersEnabled) {
      addReminder({
        id: makeId('rem'),
        title: `Follow up: ${record.title}`,
        dueDate: appFollowUpDate.trim(),
        category: 'application',
        note: `Office: ${record.responsibleOffice}`,
        linkedId: record.id,
        done: false,
        createdAt: now,
      });
    }

    setAppTitle('');
    setAppService('');
    setAppOfficialRef('');
    setAppNotes('');
    setFormError(null);
    setFeedback(
      'Application added to your local tracker. Statuses are marked "Locally Maintained / Manual" until an authorized government integration confirms them.',
    );
  };

  const handleAddReminder = () => {
    if (!remTitle.trim()) {
      setFormError('Please enter a reminder title.');
      return;
    }
    if (!isValidIsoDate(remDueDate)) {
      setFormError('Due date must use YYYY-MM-DD format.');
      return;
    }
    const reminder: FollowUpReminder = {
      id: makeId('rem'),
      title: remTitle.trim(),
      dueDate: remDueDate.trim(),
      category: remCategory,
      note: remNote.trim() || undefined,
      done: false,
      createdAt: new Date().toISOString(),
    };
    addReminder(reminder);
    setRemTitle('');
    setRemNote('');
    setFormError(null);
    setFeedback(`Reminder saved for ${reminder.dueDate} (local offline reminder).`);
  };

  const handleCopyExport = async () => {
    const text = buildActivityExportText(exportSnapshot);
    await Clipboard.setStringAsync(text);
    setFeedback('Full activity record copied to clipboard (with manual/unverified labels).');
  };

  const handleExportPdf = async () => {
    const ok = await exportActivityReportAsPdf(exportSnapshot);
    setFeedback(
      ok
        ? 'Printable PDF activity record prepared for sharing.'
        : 'PDF export is unavailable in this environment. Use Copy Text instead.',
    );
  };

  const confirmDeleteApp = (id: string) => {
    Alert.alert('Delete Tracked Item', 'Remove this locally tracked application and its timeline?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteTrackedApplication(id) },
    ]);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader
        title="My Activity & Tracker"
        subtitle="Personal status timeline, reminders & records"
        rightSlot={
          <AppButton
            label="Export"
            size="sm"
            variant="secondary"
            icon="download-outline"
            onPress={() => void handleExportPdf()}
          />
        }
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <InfoCallout
          tone="warning"
          title="Verified vs. Manual Status Notice"
          message="Gramvia only shows verified official statuses when an authorized integration confirms them. All manually entered reference numbers and statuses below are clearly labeled as local/unverified."
        />

        {/* Sub-section navigation */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hTabs}>
          {SECTIONS.map((s) => {
            const active = section === s.key;
            return (
              <Pressable
                key={s.key}
                onPress={() => {
                  setSection(s.key);
                  setFormError(null);
                }}
                style={[
                  styles.tabChip,
                  {
                    backgroundColor: active ? colors.primary : colors.surfaceElevated,
                    borderColor: active ? colors.primary : colors.border,
                  },
                ]}
              >
                <AppText
                  variant="micro"
                  style={{ color: active ? colors.textInverse : colors.textPrimary }}
                >
                  {s.label}
                </AppText>
              </Pressable>
            );
          })}
        </ScrollView>

        {feedback ? <InfoCallout tone="success" message={feedback} /> : null}
        {formError ? <InfoCallout tone="error" message={formError} /> : null}

        {/* OVERVIEW SECTION */}
        {section === 'overview' ? (
          <>
            <View style={styles.statsRow}>
              {[
                { label: 'Tracked Apps', count: trackedApplications.length, target: 'applications' as const },
                { label: 'Pending Reminders', count: pendingReminders.length, target: 'reminders' as const },
                { label: 'Complaint Drafts', count: complaintDrafts.length, route: '/issues' },
                { label: 'Submitted Reports', count: gramviaBackendOrOfficialIssues.length, route: '/issues' },
                { label: 'Checklists', count: checklists.length, route: '/readiness' },
                { label: 'Letters', count: letters.length, route: '/letters' },
              ].map((stat) => (
                <AppCard
                  key={stat.label}
                  style={styles.statCard}
                  onPress={() => {
                    if (stat.target) setSection(stat.target);
                    else if (stat.route) router.push(stat.route as never);
                  }}
                >
                  <AppText variant="title" tone="brand">
                    {stat.count}
                  </AppText>
                  <AppText variant="micro" tone="secondary" style={styles.center}>
                    {stat.label}
                  </AppText>
                </AppCard>
              ))}
            </View>

            {/* Exportable Records Card */}
            <AppCard variant="tinted">
              <SectionHeader title="Exportable Personal Records" />
              <AppText variant="caption" tone="primary">
                Export your applications, checklists, complaint drafts, user-entered reference numbers,
                follow-up dates, and notes as a shareable summary or printable PDF.
              </AppText>
              <View style={styles.rowWrap}>
                <AppButton
                  label="Copy Summary"
                  size="sm"
                  variant="outline"
                  icon="copy-outline"
                  onPress={() => void handleCopyExport()}
                />
                <AppButton
                  label="Export PDF"
                  size="sm"
                  icon="document-outline"
                  onPress={() => void handleExportPdf()}
                />
              </View>
            </AppCard>

            {/* Pending Reminders Preview */}
            <SectionHeader
              title={`Pending Follow-Up Reminders (${pendingReminders.length})`}
              actionLabel="Manage"
              onActionPress={() => setSection('reminders')}
            />
            {pendingReminders.length === 0 ? (
              <AppCard variant="muted">
                <AppText variant="caption" tone="secondary">
                  No pending follow-up reminders. Add one from the Reminders tab or when tracking an application.
                </AppText>
              </AppCard>
            ) : (
              pendingReminders.slice(0, 3).map((rem) => {
                const urgency = getReminderUrgency(rem, notificationPrefs);
                return (
                  <AppCard key={rem.id}>
                    <View style={styles.rowBetween}>
                      <StatusBadge
                        label={
                          urgency === 'overdue'
                            ? 'Overdue'
                            : urgency === 'due_soon'
                              ? 'Due Soon'
                              : `Due ${rem.dueDate}`
                        }
                        tone={urgency === 'overdue' ? 'error' : urgency === 'due_soon' ? 'warning' : 'info'}
                      />
                      <AppButton
                        label="Mark Done"
                        size="sm"
                        variant="ghost"
                        onPress={() => toggleReminderDone(rem.id)}
                      />
                    </View>
                    <AppText variant="subheading">{rem.title}</AppText>
                    {rem.note ? (
                      <AppText variant="caption" tone="secondary">
                        {rem.note}
                      </AppText>
                    ) : null}
                  </AppCard>
                );
              })
            )}

            {/* Checklists */}
            <SectionHeader
              title={`Saved Checklists (${checklists.length})`}
              actionLabel="New"
              onActionPress={() => router.push('/readiness')}
            />
            {checklists.length === 0 ? (
              <EmptyState
                icon="clipboard-outline"
                title="No saved checklists"
                description="Run the Document Readiness Finder to save a preparation checklist offline."
                actionLabel="Open Readiness Finder"
                onActionPress={() => router.push('/readiness')}
              />
            ) : (
              checklists.map((cl) => (
                <AppCard key={cl.id}>
                  <View style={styles.rowBetween}>
                    <StatusBadge
                      label={`${cl.items.filter((i) => i.ready).length}/${cl.items.length} Ready (Local)`}
                      tone="primary"
                    />
                    <AppButton
                      label="Remove"
                      size="sm"
                      variant="ghost"
                      onPress={() => deleteChecklist(cl.id)}
                    />
                  </View>
                  <AppText variant="subheading">{cl.serviceName}</AppText>
                  {cl.notes ? (
                    <AppText variant="caption" tone="secondary">
                      Note: {cl.notes}
                    </AppText>
                  ) : null}
                </AppCard>
              ))
            )}

            {/* Letters */}
            <SectionHeader
              title={`Prepared Letters & Drafts (${letters.length})`}
              actionLabel="Create"
              onActionPress={() => router.push('/letters')}
            />
            {letters.length === 0 ? (
              <EmptyState
                icon="document-text-outline"
                title="No letter drafts yet"
                description="Prepare editable application, complaint, or follow-up letters and export as PDF."
                actionLabel="Open Letter Generator"
                onActionPress={() => router.push('/letters')}
              />
            ) : (
              letters.map((lt) => (
                <AppCard key={lt.id}>
                  <View style={styles.rowBetween}>
                    <StatusBadge label={`Local Draft (${lt.kind})`} tone="warning" />
                    <AppButton
                      label="Remove"
                      size="sm"
                      variant="ghost"
                      onPress={() => deleteLetter(lt.id)}
                    />
                  </View>
                  <AppText variant="subheading">{lt.subject}</AppText>
                  <AppText variant="caption" tone="secondary">
                    To: {lt.recipientOffice}
                  </AppText>
                </AppCard>
              ))
            )}

            {/* Recent Guides */}
            <SectionHeader title="Recently Read Guides" />
            {recentGuides.map((g) => (
              <AppCard key={g.id} onPress={() => router.push(`/guide/${g.id}` as never)}>
                <View style={styles.rowBetween}>
                  <AppText variant="subheading" style={styles.flex1}>
                    {g.topicName}
                  </AppText>
                  <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
                </View>
                <AppText variant="caption" tone="secondary" numberOfLines={2}>
                  {g.summary}
                </AppText>
              </AppCard>
            ))}
          </>
        ) : null}

        {/* APPLICATIONS TRACKER SECTION */}
        {section === 'applications' ? (
          <>
            <AppCard>
              <SectionHeader
                title="Track Prepared Application"
                subtitle="Enter optional official reference numbers from your e-Sevai / portal receipt."
              />
              <AppInput
                label="Application Title"
                placeholder="e.g., Community Certificate for College"
                value={appTitle}
                onChangeText={setAppTitle}
              />
              <AppInput
                label="Service / Scheme Name"
                placeholder="e.g., Community Certificate / Old Age Pension"
                value={appService}
                onChangeText={setAppService}
              />
              <AppInput
                label="Responsible Office"
                value={appOffice}
                onChangeText={setAppOffice}
              />
              <AppInput
                label="Official Reference Number (Optional — User-Entered)"
                placeholder="Do NOT enter OTP, Aadhaar, or bank details"
                value={appOfficialRef}
                onChangeText={setAppOfficialRef}
                helperText="Labeled as User-Entered / Unverified because Gramvia has no live portal sync."
              />
              <AppInput
                label="Follow-Up Date (YYYY-MM-DD)"
                placeholder="2026-12-31"
                value={appFollowUpDate}
                onChangeText={setAppFollowUpDate}
              />
              <AppInput
                label="Follow-Up Notes"
                placeholder="e.g., Visit e-Sevai counter with acknowledgement slip..."
                multiline
                value={appNotes}
                onChangeText={setAppNotes}
              />
              <AppButton
                label="Add to Personal Tracker"
                icon="add-circle-outline"
                fullWidth
                onPress={handleAddApplication}
              />
            </AppCard>

            <SectionHeader title={`Tracked Applications (${trackedApplications.length})`} />
            {trackedApplications.length === 0 ? (
              <EmptyState
                icon="trail-sign-outline"
                title="No applications tracked yet"
                description="Add a prepared application above to maintain a local timeline, reference number, and follow-up date."
              />
            ) : (
              trackedApplications.map((app) => {
                const meta = TRACKED_STATUS_META[app.status];
                return (
                  <AppCard key={app.id}>
                    <View style={styles.rowBetween}>
                      <StatusBadge label={meta.label} tone={meta.tone} />
                      <StatusBadge
                        label={getStatusSourceLabel(app.statusSource)}
                        tone={app.statusSource === 'verified_official' ? 'success' : 'neutral'}
                      />
                    </View>
                    <AppText variant="heading">{app.title}</AppText>
                    <AppText variant="caption" tone="secondary">
                      {app.serviceName} • {app.responsibleOffice}
                    </AppText>
                    <AppText
                      variant="caption"
                      tone={app.referenceIsVerified ? 'success' : 'warning'}
                      weight="600"
                    >
                      {getReferenceVerificationLabel(
                        app.officialReferenceNumber,
                        app.referenceIsVerified,
                      )}
                    </AppText>
                    {app.followUpDate ? (
                      <AppText variant="micro" tone="navy">
                        Next Follow-Up Date: {app.followUpDate}
                      </AppText>
                    ) : null}

                    {/* Manual Status Switcher */}
                    <AppText variant="micro" tone="muted">
                      Update Status (Locally Maintained / Manual):
                    </AppText>
                    <View style={styles.rowWrap}>
                      {STATUS_OPTIONS.map((st) => {
                        const active = app.status === st;
                        return (
                          <Pressable
                            key={st}
                            onPress={() => updateTrackedApplication(app.id, { status: st })}
                            style={[
                              styles.miniChip,
                              {
                                backgroundColor: active ? colors.secondary : colors.surface,
                                borderColor: active ? colors.secondary : colors.border,
                              },
                            ]}
                          >
                            <AppText
                              variant="micro"
                              style={{ color: active ? colors.textInverse : colors.textPrimary }}
                            >
                              {TRACKED_STATUS_META[st].label.split(' (')[0]}
                            </AppText>
                          </Pressable>
                        );
                      })}
                    </View>

                    {/* Add / Update Reference Number */}
                    <View style={styles.inlineRow}>
                      <View style={styles.flex1}>
                        <AppInput
                          placeholder="Update official ref no. (unverified)"
                          value={refInputs[app.id] ?? ''}
                          onChangeText={(txt) => setRefInputs((prev) => ({ ...prev, [app.id]: txt }))}
                        />
                      </View>
                      <AppButton
                        label="Save Ref"
                        size="sm"
                        variant="outline"
                        onPress={() => {
                          updateTrackedApplication(app.id, {
                            officialReferenceNumber: refInputs[app.id] ?? '',
                            timelineNote: 'User updated official reference number (unverified).',
                          });
                          setRefInputs((prev) => ({ ...prev, [app.id]: '' }));
                        }}
                      />
                    </View>

                    {/* Follow-up Notes */}
                    <View style={styles.inlineRow}>
                      <View style={styles.flex1}>
                        <AppInput
                          placeholder="Add follow-up note to timeline..."
                          value={noteInputs[app.id] ?? ''}
                          onChangeText={(txt) => setNoteInputs((prev) => ({ ...prev, [app.id]: txt }))}
                        />
                      </View>
                      <AppButton
                        label="Add Note"
                        size="sm"
                        variant="outline"
                        onPress={() => {
                          const txt = (noteInputs[app.id] ?? '').trim();
                          if (!txt) return;
                          updateTrackedApplication(app.id, {
                            followUpNotes: txt,
                            timelineNote: txt,
                          });
                          setNoteInputs((prev) => ({ ...prev, [app.id]: '' }));
                        }}
                      />
                    </View>

                    {/* Status Timeline */}
                    <View style={[styles.timelineBox, { backgroundColor: colors.surface }]}>
                      <AppText variant="caption" weight="700">
                        Status Timeline ({app.timeline.length})
                      </AppText>
                      {app.timeline.slice(0, 5).map((ev) => (
                        <View key={ev.id} style={styles.timelineRow}>
                          <Ionicons
                            name={
                              ev.source === 'verified_official'
                                ? 'shield-checkmark-outline'
                                : 'ellipse'
                            }
                            size={10}
                            color={
                              ev.source === 'verified_official' ? colors.success : colors.primary
                            }
                            style={styles.timelineDot}
                          />
                          <View style={styles.flex1}>
                            <AppText variant="micro">{ev.label}</AppText>
                            {ev.note ? (
                              <AppText variant="micro" tone="secondary">
                                {ev.note}
                              </AppText>
                            ) : null}
                            <AppText variant="micro" tone="muted">
                              {new Date(ev.date).toLocaleString('en-IN')} •{' '}
                              {ev.source === 'verified_official' ? 'Verified' : 'Manual/Local'}
                            </AppText>
                          </View>
                        </View>
                      ))}
                    </View>

                    <View style={styles.rowWrap}>
                      <AppButton
                        label="Draft Follow-Up Letter"
                        size="sm"
                        variant="secondary"
                        icon="document-text-outline"
                        onPress={() => router.push('/letters')}
                      />
                      <AppButton
                        label="Delete"
                        size="sm"
                        variant="ghost"
                        onPress={() => confirmDeleteApp(app.id)}
                      />
                    </View>
                  </AppCard>
                );
              })
            )}
          </>
        ) : null}

        {/* REMINDERS SECTION */}
        {section === 'reminders' ? (
          <>
            <AppCard>
              <SectionHeader
                title="Add Follow-Up Reminder"
                subtitle="Stored offline in Gramvia so you never miss important follow-up dates."
              />
              <AppInput
                label="Reminder Title"
                placeholder="e.g., Visit Taluk Office with receipt"
                value={remTitle}
                onChangeText={setRemTitle}
              />
              <AppInput
                label="Due Date (YYYY-MM-DD)"
                placeholder="2026-12-31"
                value={remDueDate}
                onChangeText={setRemDueDate}
              />
              <View style={styles.rowWrap}>
                {REMINDER_CATEGORIES.map((cat) => (
                  <Pressable
                    key={cat}
                    onPress={() => setRemCategory(cat)}
                    style={[
                      styles.miniChip,
                      {
                        backgroundColor: remCategory === cat ? colors.primary : colors.surface,
                        borderColor: remCategory === cat ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    <AppText
                      variant="micro"
                      style={{ color: remCategory === cat ? colors.textInverse : colors.textPrimary }}
                    >
                      {cat}
                    </AppText>
                  </Pressable>
                ))}
              </View>
              <AppInput
                label="Optional Note"
                placeholder="Documents to carry or person to meet"
                value={remNote}
                onChangeText={setRemNote}
              />
              <AppButton
                label="Save Reminder"
                icon="alarm-outline"
                fullWidth
                onPress={handleAddReminder}
              />
            </AppCard>

            <SectionHeader title={`All Reminders (${reminders.length})`} />
            {reminders.length === 0 ? (
              <EmptyState
                icon="notifications-off-outline"
                title="No reminders yet"
                description="Add a follow-up date above to track upcoming office visits or deadline checks."
              />
            ) : (
              reminders.map((rem) => {
                const urgency = getReminderUrgency(rem, notificationPrefs);
                return (
                  <AppCard key={rem.id}>
                    <View style={styles.rowBetween}>
                      <StatusBadge
                        label={
                          urgency === 'done'
                            ? 'Completed'
                            : urgency === 'overdue'
                              ? 'Overdue'
                              : urgency === 'due_soon'
                                ? 'Due Soon'
                                : 'Upcoming'
                        }
                        tone={
                          urgency === 'done'
                            ? 'success'
                            : urgency === 'overdue'
                              ? 'error'
                              : urgency === 'due_soon'
                                ? 'warning'
                                : 'info'
                        }
                      />
                      <AppText variant="micro" tone="muted">
                        Due: {rem.dueDate}
                      </AppText>
                    </View>
                    <AppText variant="subheading">{rem.title}</AppText>
                    <AppText variant="micro" tone="secondary">
                      Category: {rem.category}
                      {rem.note ? ` • ${rem.note}` : ''}
                    </AppText>
                    <View style={styles.rowWrap}>
                      <AppButton
                        label={rem.done ? 'Reopen' : 'Mark Done'}
                        size="sm"
                        variant={rem.done ? 'outline' : 'primary'}
                        onPress={() => toggleReminderDone(rem.id)}
                      />
                      <AppButton
                        label="Delete"
                        size="sm"
                        variant="ghost"
                        onPress={() => deleteReminder(rem.id)}
                      />
                    </View>
                  </AppCard>
                );
              })
            )}
          </>
        ) : null}

        {/* UNIFIED HISTORY SECTION */}
        {section === 'history' ? (
          <>
            <SectionHeader
              title={`Application & Activity History (${history.length})`}
              subtitle="Combined chronological log of local & tracked items"
              actionLabel="Copy Log"
              onActionPress={() => void handleCopyExport()}
            />
            {history.length === 0 ? (
              <EmptyState
                icon="time-outline"
                title="No history recorded yet"
                description="As you prepare checklists, letters, issue drafts, documents, or tracked applications, they appear here."
              />
            ) : (
              history.map((item) => (
                <AppCard key={item.id}>
                  <View style={styles.rowBetween}>
                    <StatusBadge label={item.kind.toUpperCase()} tone="secondary" />
                    <AppText variant="micro" tone="muted">
                      {new Date(item.timestamp).toLocaleDateString('en-IN')}
                    </AppText>
                  </View>
                  <AppText variant="subheading">{item.title}</AppText>
                  <AppText variant="caption" tone="secondary">
                    {item.subtitle}
                  </AppText>
                  <AppText variant="micro" tone="navy">
                    Source: {item.sourceLabel}
                  </AppText>
                </AppCard>
              ))
            )}
          </>
        ) : null}

        {/* NOTIFICATION PREFERENCES SECTION */}
        {section === 'preferences' ? (
          <>
            <InfoCallout
              tone="info"
              title="Local In-App Reminders Active"
              message="Push notifications from remote government servers require authorized integrations. These preferences control Gramvia's local reminder highlights and alert badges."
            />
            <AppCard>
              <SectionHeader title="Notification Preferences" />
              <View style={styles.switchRow}>
                <View style={styles.flex1}>
                  <AppText variant="bodyStrong">Follow-Up Date Reminders</AppText>
                  <AppText variant="caption" tone="secondary">
                    Auto-create reminders when tracking new applications.
                  </AppText>
                </View>
                <Switch
                  value={notificationPrefs.followUpRemindersEnabled}
                  onValueChange={(v) =>
                    updateNotificationPrefs({ followUpRemindersEnabled: v })
                  }
                />
              </View>
              <View style={styles.switchRow}>
                <View style={styles.flex1}>
                  <AppText variant="bodyStrong">Checklist Reminders</AppText>
                  <AppText variant="caption" tone="secondary">
                    Highlight incomplete document checklists inside Activity.
                  </AppText>
                </View>
                <Switch
                  value={notificationPrefs.checklistRemindersEnabled}
                  onValueChange={(v) =>
                    updateNotificationPrefs({ checklistRemindersEnabled: v })
                  }
                />
              </View>
              <View style={styles.switchRow}>
                <View style={styles.flex1}>
                  <AppText variant="bodyStrong">Gram Sabha Awareness Alerts</AppText>
                  <AppText variant="caption" tone="secondary">
                    Show statutory Gram Sabha participation reminders in Home.
                  </AppText>
                </View>
                <Switch
                  value={notificationPrefs.gramSabhaAlertsEnabled}
                  onValueChange={(v) =>
                    updateNotificationPrefs({ gramSabhaAlertsEnabled: v })
                  }
                />
              </View>

              <AppText variant="caption" weight="700">
                Highlight reminders due within:
              </AppText>
              <View style={styles.rowWrap}>
                {LEAD_DAY_OPTIONS.map((days) => {
                  const active = notificationPrefs.reminderDaysBefore === days;
                  return (
                    <Pressable
                      key={days}
                      onPress={() => updateNotificationPrefs({ reminderDaysBefore: days })}
                      style={[
                        styles.miniChip,
                        {
                          backgroundColor: active ? colors.primary : colors.surface,
                          borderColor: active ? colors.primary : colors.border,
                        },
                      ]}
                    >
                      <AppText
                        variant="micro"
                        style={{ color: active ? colors.textInverse : colors.textPrimary }}
                      >
                        {days === 0 ? 'Same day' : `${days} day${days > 1 ? 's' : ''}`}
                      </AppText>
                    </Pressable>
                  );
                })}
              </View>
            </AppCard>
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxxl },
  hTabs: { gap: SPACING.xs + 2, paddingRight: SPACING.md },
  tabChip: {
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md + 2,
    paddingVertical: SPACING.xs + 3,
  },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  statCard: { width: '48.3%', alignItems: 'center' },
  center: { textAlign: 'center' },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    flexWrap: 'wrap',
  },
  rowWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs + 2, alignItems: 'center' },
  inlineRow: { flexDirection: 'row', alignItems: 'flex-end', gap: SPACING.sm },
  miniChip: {
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 5,
  },
  timelineBox: {
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.sm,
  },
  timelineDot: { marginTop: 4 },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    paddingVertical: 4,
  },
  flex1: { flex: 1 },
});
