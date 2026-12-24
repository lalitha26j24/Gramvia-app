import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppText,
  EmptyState,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { PANCHAYAT_GUIDES } from '@/data/panchayatGuides';
import { useAppStore } from '@/store/AppContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { SPACING } from '@/theme/tokens';

export default function ActivityScreen() {
  const { colors } = useAppTheme();
  const {
    checklists,
    deleteChecklist,
    letters,
    deleteLetter,
    documents,
    issues,
    recentGuideIds,
  } = useAppStore();

  const recentGuides = recentGuideIds
    .map((id) => PANCHAYAT_GUIDES.find((g) => g.id === id))
    .filter((g): g is (typeof PANCHAYAT_GUIDES)[number] => Boolean(g));

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader
        title="My Activity"
        subtitle="Saved checklists, drafts, documents & history"
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Summary Stats */}
        <View style={styles.statsRow}>
          {[
            { label: 'Checklists', count: checklists.length, route: '/readiness' },
            { label: 'Letters', count: letters.length, route: '/letters' },
            { label: 'Documents', count: documents.length, route: '/documents' },
            { label: 'Draft Issues', count: issues.length, route: '/issues' },
          ].map((stat) => (
            <AppCard
              key={stat.label}
              style={styles.statCard}
              onPress={() => router.push(stat.route as never)}
            >
              <AppText variant="title" tone="brand">
                {stat.count}
              </AppText>
              <AppText variant="micro" tone="secondary">
                {stat.label}
              </AppText>
            </AppCard>
          ))}
        </View>

        {/* Checklists */}
        <SectionHeader
          title="Saved Document Checklists"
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
                  label={`${cl.items.filter((i) => i.ready).length}/${cl.items.length} Ready`}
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

        {/* Saved Letters */}
        <SectionHeader
          title="Prepared Letters & Drafts"
          actionLabel="Create"
          onActionPress={() => router.push('/letters')}
        />
        {letters.length === 0 ? (
          <EmptyState
            icon="document-text-outline"
            title="No letter drafts yet"
            description="Create editable application, complaint, or follow-up letters and export as PDF."
            actionLabel="Open Letter Generator"
            onActionPress={() => router.push('/letters')}
          />
        ) : (
          letters.map((lt) => (
            <AppCard key={lt.id}>
              <View style={styles.rowBetween}>
                <StatusBadge label={`Draft (${lt.kind})`} tone="warning" />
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
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.lg, paddingBottom: SPACING.xxxl },
  statsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  statCard: { width: '48.3%', alignItems: 'center' },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  flex1: { flex: 1 },
});

