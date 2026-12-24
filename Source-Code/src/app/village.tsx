import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import * as Linking from 'expo-linking';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
  AppText,
  EmptyState,
  InfoCallout,
  SectionHeader,
  SourceMetaCard,
  StatusBadge,
} from '@/components';
import { VERIFIED_ANNOUNCEMENTS } from '@/data/directory';
import {
  DEVELOPMENT_CATEGORIES,
  DEVELOPMENT_TERM_GLOSSARY,
  GRAM_SABHA_AGENDA_GUIDE,
  GRAM_SABHA_PARTICIPATION_STEPS,
  PUBLIC_DEVELOPMENT_PLANS,
  sanitizeAreaForPublicMap,
} from '@/data/villageDevelopment';
import { exportTextAsPdfAndShare } from '@/services/letterGenerator';
import { useAppStore } from '@/store/AppContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';
import type { DevelopmentProjectCategory } from '@/types/civic';

type VillageTab = 'development' | 'gram_sabha' | 'issue_map';

const TABS: readonly { key: VillageTab; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'development', label: 'Development', icon: 'construct-outline' },
  { key: 'gram_sabha', label: 'Gram Sabha', icon: 'people-outline' },
  { key: 'issue_map', label: 'Issue Map', icon: 'map-outline' },
];

export default function VillageScreen() {
  const { colors } = useAppTheme();
  const {
    profile,
    issues,
    gramSabhaNotes,
    addGramSabhaNote,
    deleteGramSabhaNote,
    suggestionDrafts,
    addSuggestionDraft,
    deleteSuggestionDraft,
  } = useAppStore();

  const [activeTab, setActiveTab] = useState<VillageTab>('development');
  const [devCategory, setDevCategory] = useState<DevelopmentProjectCategory | 'All'>('All');

  // Personal Gram Sabha notes state
  const [meetingLabel, setMeetingLabel] = useState('');
  const [meetingNotes, setMeetingNotes] = useState('');
  const [noteFeedback, setNoteFeedback] = useState<string | null>(null);

  // Citizen suggestion draft state
  const [sugTopic, setSugTopic] = useState('');
  const [sugArea, setSugArea] = useState('');
  const [sugText, setSugText] = useState('');

  // Issue map category filter
  const [mapCategoryFilter, setMapCategoryFilter] = useState<string>('All');

  const filteredPlans = useMemo(() => {
    if (devCategory === 'All') return PUBLIC_DEVELOPMENT_PLANS;
    return PUBLIC_DEVELOPMENT_PLANS.filter((p) => p.category === devCategory);
  }, [devCategory]);

  // Privacy-safe aggregation of local issues by category and general area
  const categoryBreakdown = useMemo(() => {
    const counts = new Map<string, number>();
    for (const iss of issues) {
      counts.set(iss.category, (counts.get(iss.category) ?? 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [issues]);

  const mapCategories = useMemo(
    () => ['All', ...Array.from(new Set(issues.map((i) => i.category)))],
    [issues],
  );

  const areaGroups = useMemo(() => {
    const filtered =
      mapCategoryFilter === 'All' ? issues : issues.filter((i) => i.category === mapCategoryFilter);
    const map = new Map<string, typeof filtered>();
    for (const iss of filtered) {
      const area = sanitizeAreaForPublicMap(iss.locationLabel);
      const list = map.get(area) ?? [];
      list.push(iss);
      map.set(area, list);
    }
    return Array.from(map.entries());
  }, [issues, mapCategoryFilter]);

  const handleSaveNote = () => {
    if (!meetingNotes.trim()) {
      setNoteFeedback('Please write your personal note before saving.');
      return;
    }
    addGramSabhaNote({
      id: `gsn-${Date.now()}`,
      meetingLabel: meetingLabel.trim() || 'Upcoming Gram Sabha',
      notes: meetingNotes.trim(),
      createdAt: new Date().toISOString(),
      isPersonalDraft: true,
    });
    setMeetingLabel('');
    setMeetingNotes('');
    setNoteFeedback(
      'Personal note saved locally. Reminder: This is NOT an official Gram Sabha meeting minute.',
    );
  };

  const handleSaveSuggestion = () => {
    if (!sugTopic.trim() || !sugText.trim()) {
      setNoteFeedback('Please enter both a suggestion topic and proposal text.');
      return;
    }
    addSuggestionDraft({
      id: `sug-${Date.now()}`,
      topic: sugTopic.trim(),
      areaOrWard: sugArea.trim() || 'General Village Area',
      proposalText: sugText.trim(),
      createdAt: new Date().toISOString(),
      isOfficialRecord: false,
    });
    setSugTopic('');
    setSugArea('');
    setSugText('');
    setNoteFeedback('Citizen suggestion draft saved locally (not officially submitted).');
  };

  const handleExportSuggestion = async (topic: string, area: string, body: string) => {
    const text = `Gram Sabha Citizen Suggestion Draft\nTopic: ${topic}\nArea/Ward: ${area}\n\n${body}\n\nNOTE: Draft prepared in Gramvia — NOT an official Gram Sabha record.`;
    await Clipboard.setStringAsync(text);
    const ok = await exportTextAsPdfAndShare(`Suggestion: ${topic}`, text);
    setNoteFeedback(
      ok
        ? 'Suggestion copied and PDF prepared for printing/sharing.'
        : 'Suggestion copied to clipboard.',
    );
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader
        title="Village & Gram Sabha"
        subtitle={`${profile.district} • ${profile.localBody}`}
        showBack
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Tab Switcher */}
        <View style={styles.tabRow}>
          {TABS.map((tab) => {
            const active = activeTab === tab.key;
            return (
              <Pressable
                key={tab.key}
                onPress={() => {
                  setActiveTab(tab.key);
                  setNoteFeedback(null);
                }}
                style={[
                  styles.tabBtn,
                  {
                    backgroundColor: active ? colors.primary : colors.surfaceElevated,
                    borderColor: active ? colors.primary : colors.border,
                  },
                ]}
              >
                <Ionicons
                  name={tab.icon}
                  size={16}
                  color={active ? colors.textInverse : colors.textPrimary}
                />
                <AppText
                  variant="micro"
                  style={{ color: active ? colors.textInverse : colors.textPrimary }}
                >
                  {tab.label}
                </AppText>
              </Pressable>
            );
          })}
        </View>

        {noteFeedback ? <InfoCallout tone="info" message={noteFeedback} /> : null}

        {/* TAB 1: VILLAGE DEVELOPMENT EXPLORER */}
        {activeTab === 'development' ? (
          <>
            <InfoCallout
              tone="warning"
              title="Public Source Honesty Notice"
              message="Live village budgets, contractor amounts, and project completion percentages are NOT preloaded or fabricated here. Always verify official figures on eGramSwaraj (egramswaraj.gov.in)."
            />

            {/* Panchayat Profile Card */}
            <AppCard variant="tinted">
              <StatusBadge label="Panchayat Profile" tone="primary" icon="business-outline" />
              <AppText variant="heading" tone="brand">
                {profile.localBody}
              </AppText>
              <AppText variant="caption" tone="primary">
                District: {profile.district}, {profile.state}
              </AppText>
              <AppText variant="caption" tone="secondary">
                To view your exact Village Panchayat’s approved annual action plan, elected
                representatives, and financial progress, select your State → District → Block →
                Panchayat on eGramSwaraj.
              </AppText>
              <AppButton
                label="Open eGramSwaraj Portal"
                size="sm"
                icon="open-outline"
                onPress={() => void Linking.openURL('https://egramswaraj.gov.in/')}
              />
            </AppCard>

            {/* Category filter */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hList}>
              {(['All', ...DEVELOPMENT_CATEGORIES] as const).map((cat) => {
                const active = devCategory === cat;
                return (
                  <Pressable
                    key={cat}
                    onPress={() => setDevCategory(cat)}
                    style={[
                      styles.chip,
                      {
                        backgroundColor: active ? colors.secondary : colors.surfaceElevated,
                        borderColor: active ? colors.secondary : colors.border,
                      },
                    ]}
                  >
                    <AppText
                      variant="micro"
                      style={{ color: active ? colors.textInverse : colors.textPrimary }}
                    >
                      {cat}
                    </AppText>
                  </Pressable>
                );
              })}
            </ScrollView>

            <SectionHeader
              title={`Public Development Plans & Assets (${filteredPlans.length})`}
              subtitle="Reference categories aligned with eGramSwaraj & GPDP"
            />
            {filteredPlans.map((plan) => (
              <AppCard key={plan.id}>
                <View style={styles.rowBetween}>
                  <StatusBadge label={plan.category} tone="success" />
                  <AppText variant="micro" tone="muted">
                    Updated: {plan.lastUpdatedDate}
                  </AppText>
                </View>
                <AppText variant="heading">{plan.title}</AppText>
                <AppText variant="body" tone="secondary">
                  {plan.description}
                </AppText>
                <AppText variant="caption" weight="700">
                  Public Assets:{' '}
                  <AppText variant="caption" tone="secondary">
                    {plan.publicAssetType}
                  </AppText>
                </AppText>
                <AppText variant="caption" tone="navy">
                  Progress: {plan.progressStatusNote}
                </AppText>
                <AppText variant="caption" tone="warning">
                  Financial Info: {plan.financialInfoNote}
                </AppText>
                <AppButton
                  label="Verify on Official Portal"
                  size="sm"
                  variant="outline"
                  icon="open-outline"
                  onPress={() => void Linking.openURL(plan.officialPortalUrl)}
                />
                <SourceMetaCard source={plan.source} compact />
              </AppCard>
            ))}

            {/* Simple Explanations of Government Terms */}
            <SectionHeader title="Simple Explanations of Civic Terms" />
            {DEVELOPMENT_TERM_GLOSSARY.map((item) => (
              <AppCard key={item.term} variant="muted">
                <AppText variant="subheading" tone="brand">
                  {item.term}
                </AppText>
                <AppText variant="caption" tone="secondary">
                  {item.meaning}
                </AppText>
              </AppCard>
            ))}
          </>
        ) : null}

        {/* TAB 2: GRAM SABHA COMPANION */}
        {activeTab === 'gram_sabha' ? (
          <>
            <InfoCallout
              tone="warning"
              title="Personal Notes ≠ Official Minutes"
              message="Gramvia does NOT publish fabricated meeting minutes. Notes and suggestion drafts saved here are strictly personal preparation records — official minutes are maintained only by your Village Panchayat."
            />

            {/* Public Announcements */}
            <SectionHeader title="Public Announcements & Awareness" />
            {VERIFIED_ANNOUNCEMENTS.map((ann) => (
              <AppCard key={ann.id}>
                <StatusBadge label={ann.category} tone="info" />
                <AppText variant="subheading">{ann.title}</AppText>
                <AppText variant="caption" tone="secondary">
                  {ann.summary}
                </AppText>
                <SourceMetaCard source={ann.source} compact />
              </AppCard>
            ))}

            {/* Participation Guide */}
            <AppCard variant="tinted">
              <SectionHeader title="Meeting Participation Guide" />
              {GRAM_SABHA_PARTICIPATION_STEPS.map((step, idx) => (
                <AppText key={step} variant="caption" tone="primary">
                  {idx + 1}. {step}
                </AppText>
              ))}
            </AppCard>

            {/* Agenda Explanation & Question Preparation */}
            <SectionHeader title="Common Agenda & Question Prep" />
            {GRAM_SABHA_AGENDA_GUIDE.map((ag) => (
              <AppCard key={ag.id}>
                <AppText variant="heading">{ag.topic}</AppText>
                <AppText variant="caption" tone="secondary">
                  {ag.simpleExplanation}
                </AppText>
                <AppText variant="caption" weight="700" tone="navy">
                  Helpful Questions You Can Ask:
                </AppText>
                {ag.suggestedQuestions.map((q) => (
                  <AppText key={q} variant="caption" tone="primary">
                    • {q}
                  </AppText>
                ))}
              </AppCard>
            ))}

            {/* Personal Meeting Notes */}
            <AppCard>
              <SectionHeader
                title="Personal Meeting Notes"
                subtitle="Private offline scratchpad — NOT an official record"
              />
              <AppInput
                label="Meeting Label / Date"
                placeholder="e.g., Gram Sabha — Ward 4 notes"
                value={meetingLabel}
                onChangeText={setMeetingLabel}
              />
              <AppInput
                label="Your Personal Notes / Questions"
                placeholder="Key points discussed, promises noted, follow-up items..."
                multiline
                value={meetingNotes}
                onChangeText={setMeetingNotes}
              />
              <AppButton
                label="Save Personal Note"
                icon="save-outline"
                fullWidth
                onPress={handleSaveNote}
              />
            </AppCard>

            {gramSabhaNotes.map((n) => (
              <AppCard key={n.id}>
                <View style={styles.rowBetween}>
                  <StatusBadge label="Personal Note (Not Official)" tone="warning" />
                  <AppButton
                    label="Delete"
                    size="sm"
                    variant="ghost"
                    onPress={() => deleteGramSabhaNote(n.id)}
                  />
                </View>
                <AppText variant="subheading">{n.meetingLabel}</AppText>
                <AppText variant="caption" tone="secondary">
                  {n.notes}
                </AppText>
                <AppText variant="micro" tone="muted">
                  Saved {new Date(n.createdAt).toLocaleString('en-IN')}
                </AppText>
              </AppCard>
            ))}

            {/* Citizen Suggestion Drafts */}
            <AppCard>
              <SectionHeader
                title="Draft Citizen Suggestion"
                subtitle="Prepare a clear written proposal to hand in or read at Gram Sabha"
              />
              <AppInput
                label="Proposal Topic"
                placeholder="e.g., Desilt Ward 2 drainage before monsoon"
                value={sugTopic}
                onChangeText={setSugTopic}
              />
              <AppInput
                label="General Area / Ward"
                placeholder="e.g., Near primary school lane"
                value={sugArea}
                onChangeText={setSugArea}
              />
              <AppInput
                label="Suggestion Details"
                placeholder="Describe the issue and how the village benefits..."
                multiline
                value={sugText}
                onChangeText={setSugText}
              />
              <AppButton
                label="Save Suggestion Draft"
                icon="create-outline"
                fullWidth
                onPress={handleSaveSuggestion}
              />
            </AppCard>

            {suggestionDrafts.map((d) => (
              <AppCard key={d.id}>
                <View style={styles.rowBetween}>
                  <StatusBadge label="Citizen Draft (Not Submitted)" tone="neutral" />
                  <AppButton
                    label="Delete"
                    size="sm"
                    variant="ghost"
                    onPress={() => deleteSuggestionDraft(d.id)}
                  />
                </View>
                <AppText variant="subheading">{d.topic}</AppText>
                <AppText variant="micro" tone="navy">
                  Area: {d.areaOrWard}
                </AppText>
                <AppText variant="caption" tone="secondary">
                  {d.proposalText}
                </AppText>
                <AppButton
                  label="Copy / Export PDF"
                  size="sm"
                  variant="outline"
                  icon="document-outline"
                  onPress={() => void handleExportSuggestion(d.topic, d.areaOrWard, d.proposalText)}
                />
              </AppCard>
            ))}
          </>
        ) : null}

        {/* TAB 3: PRIVACY-PRESERVING VILLAGE ISSUE MAP */}
        {activeTab === 'issue_map' ? (
          <>
            <InfoCallout
              tone="info"
              title="Privacy & Moderation Protections"
              message="To protect citizen privacy, this view groups issues by category and general area/ward ONLY — exact GPS coordinates and personal identities are stripped. Only moderated entries would appear publicly when connected to a backend."
            />

            <AppButton
              label="Report a Village Issue"
              icon="megaphone-outline"
              onPress={() => router.push('/issues')}
            />

            {issues.length === 0 ? (
              <EmptyState
                icon="map-outline"
                title="No local issues logged yet"
                description="Create issue drafts in Village Issue Reporting to visualize counts by category and general area here."
                actionLabel="Open Issue Reporter"
                onActionPress={() => router.push('/issues')}
              />
            ) : (
              <>
                <AppCard>
                  <SectionHeader
                    title={`Issues by Category (${issues.length})`}
                    subtitle="Local device summary"
                  />
                  {categoryBreakdown.map(([cat, count]) => {
                    const pct = Math.max(8, Math.round((count / issues.length) * 100));
                    return (
                      <View key={cat} style={styles.barItem}>
                        <View style={styles.rowBetween}>
                          <AppText variant="caption" weight="600">
                            {cat}
                          </AppText>
                          <AppText variant="micro" tone="muted">
                            {count}
                          </AppText>
                        </View>
                        <View style={[styles.barTrack, { backgroundColor: colors.surfaceMuted }]}>
                          <View
                            style={[
                              styles.barFill,
                              { width: `${pct}%`, backgroundColor: colors.primary },
                            ]}
                          />
                        </View>
                      </View>
                    );
                  })}
                </AppCard>

                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hList}>
                  {mapCategories.map((cat) => {
                    const active = mapCategoryFilter === cat;
                    return (
                      <Pressable
                        key={cat}
                        onPress={() => setMapCategoryFilter(cat)}
                        style={[
                          styles.chip,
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
                          {cat}
                        </AppText>
                      </Pressable>
                    );
                  })}
                </ScrollView>

                <SectionHeader title="General Area Overview (GPS Masked)" />
                {areaGroups.map(([area, list]) => (
                  <AppCard key={area}>
                    <View style={styles.rowBetween}>
                      <View style={styles.areaHeader}>
                        <Ionicons name="location-outline" size={18} color={colors.secondary} />
                        <AppText variant="subheading" style={styles.flex1}>
                          {area}
                        </AppText>
                      </View>
                      <StatusBadge label={`${list.length} report(s)`} tone="secondary" />
                    </View>
                    {list.map((iss) => (
                      <View key={iss.id} style={styles.issueRow}>
                        <AppText variant="caption" weight="600">
                          • {iss.category}: {iss.title}
                        </AppText>
                        <AppText variant="micro" tone="muted">
                          {iss.status === 'submitted_to_government'
                            ? 'Officially Submitted'
                            : iss.status === 'sent_to_gramvia_backend'
                              ? 'Pending Moderation / Backend'
                              : 'Local Draft (Private)'}
                        </AppText>
                      </View>
                    ))}
                  </AppCard>
                ))}
              </>
            )}
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxxl },
  tabRow: { flexDirection: 'row', gap: SPACING.xs + 2 },
  tabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    paddingVertical: SPACING.sm + 2,
    paddingHorizontal: SPACING.xs,
  },
  hList: { gap: SPACING.xs + 2, paddingRight: SPACING.md },
  chip: {
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.xs,
    flexWrap: 'wrap',
  },
  barItem: { gap: 4 },
  barTrack: { height: 10, borderRadius: 5, overflow: 'hidden' },
  barFill: { height: 10, borderRadius: 5 },
  areaHeader: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 },
  issueRow: { gap: 2, paddingLeft: SPACING.xs },
  flex1: { flex: 1 },
});
