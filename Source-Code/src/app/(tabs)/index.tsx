import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  AppButton,
  AppCard,
  AppText,
  GramviaLogo,
  InfoCallout,
  SectionHeader,
  SourceMetaCard,
  StatusBadge,
} from '@/components';
import { AWARENESS_TIPS, DEVELOPMENT_HIGHLIGHTS, VERIFIED_ANNOUNCEMENTS } from '@/data/directory';
import { PANCHAYAT_GUIDES } from '@/data/panchayatGuides';
import { GOVERNMENT_SERVICES } from '@/data/services';
import { useI18n } from '@/i18n/I18nContext';
import { useAppStore } from '@/store/AppContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useAppTheme();
  const { t, language } = useI18n();
  const { onboardingDone, profile, recentGuideIds, checklists } = useAppStore();

  const lastGuide =
    PANCHAYAT_GUIDES.find((g) => g.id === recentGuideIds[0]) ?? PANCHAYAT_GUIDES[0];
  const recentGuides = recentGuideIds
    .map((id) => PANCHAYAT_GUIDES.find((g) => g.id === id))
    .filter((g): g is (typeof PANCHAYAT_GUIDES)[number] => Boolean(g))
    .slice(0, 3);
  const featuredServices = GOVERNMENT_SERVICES.slice(0, 4);
  const tipIndex = new Date().getDate() % AWARENESS_TIPS.length;

  const getGuideTitle = (g: (typeof PANCHAYAT_GUIDES)[number]) =>
    language === 'ta' ? g.topicNameTa : language === 'hi' ? g.topicNameHi : g.topicName;

  const getServiceTitle = (s: (typeof GOVERNMENT_SERVICES)[number]) =>
    language === 'ta' ? s.nameTa : language === 'hi' ? s.nameHi : s.name;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={[
        styles.content,
        { paddingTop: insets.top + SPACING.md, paddingBottom: SPACING.xxxl },
      ]}
      showsVerticalScrollIndicator={false}
    >
      {/* Top Brand & Welcome Header */}
      <View style={styles.headerRow}>
        <GramviaLogo size={42} showWordmark subtitle={`${profile.district}, ${profile.state}`} />
        <Pressable
          onPress={() => router.push('/onboarding')}
          accessibilityRole="button"
          accessibilityLabel="Setup guide and preferences"
          style={[styles.iconBtn, { backgroundColor: colors.surfaceElevated, borderColor: colors.border }]}
        >
          <Ionicons name="options-outline" size={20} color={colors.primary} />
        </Pressable>
      </View>

      <AppCard variant="tinted">
        <StatusBadge
          label={profile.familyAssistanceMode ? `Family Mode: ${profile.activeFamilyMemberLabel}` : t.common.offlineReady}
          tone="primary"
          icon={profile.familyAssistanceMode ? 'people-outline' : 'cloud-offline-outline'}
        />
        <AppText variant="title" tone="brand">
          {t.home.greeting}, {profile.displayName}
        </AppText>
        <AppText variant="caption" tone="primary">
          {t.tagline}
        </AppText>
        {!onboardingDone ? (
          <AppButton
            label="Personalize Language & Location (3-Step Setup)"
            variant="primary"
            size="sm"
            icon="sparkles-outline"
            onPress={() => router.push('/onboarding')}
          />
        ) : null}
      </AppCard>

      {/* Universal Search Bar Trigger */}
      <Pressable
        onPress={() => router.push('/search')}
        accessibilityRole="search"
        accessibilityLabel={t.common.searchPlaceholder}
        style={[
          styles.searchBar,
          { backgroundColor: colors.surfaceElevated, borderColor: colors.borderStrong },
        ]}
      >
        <Ionicons name="search-outline" size={20} color={colors.primary} />
        <AppText variant="body" tone="muted" numberOfLines={1} style={styles.flex1}>
          {t.common.searchPlaceholder}
        </AppText>
        <Ionicons name="mic-outline" size={18} color={colors.secondary} />
      </Pressable>

      {/* Quick Civic Action Grid */}
      <View style={styles.actionGrid}>
        {[
          { label: t.home.askAi, icon: 'chatbubble-ellipses-outline' as const, route: '/assistant', color: colors.primary },
          { label: t.home.docReadiness, icon: 'clipboard-outline' as const, route: '/readiness', color: colors.secondary },
          { label: t.home.schemeDiscovery, icon: 'gift-outline' as const, route: '/schemes', color: colors.primary },
          { label: t.home.reportIssue, icon: 'megaphone-outline' as const, route: '/issues', color: colors.accent },
          { label: 'Letter Generator', icon: 'document-text-outline' as const, route: '/letters', color: colors.secondary },
          { label: 'Document Organizer', icon: 'scan-outline' as const, route: '/documents', color: colors.primary },
        ].map((item) => (
          <Pressable
            key={item.label}
            onPress={() => router.push(item.route as never)}
            accessibilityRole="button"
            accessibilityLabel={item.label}
            style={({ pressed }) => [
              styles.actionTile,
              {
                backgroundColor: colors.surfaceElevated,
                borderColor: colors.border,
                opacity: pressed ? 0.88 : 1,
              },
            ]}
          >
            <View style={[styles.tileIcon, { backgroundColor: colors.surface }]}>
              <Ionicons name={item.icon} size={22} color={item.color} />
            </View>
            <AppText variant="caption" weight="700" numberOfLines={2}>
              {item.label}
            </AppText>
          </Pressable>
        ))}
      </View>

      {/* Continue Where You Left Off */}
      <SectionHeader title={t.home.continueTitle} />
      <AppCard onPress={() => router.push(`/guide/${lastGuide.id}` as never)}>
        <View style={styles.rowBetween}>
          <StatusBadge label="Resume Guide" tone="secondary" icon="book-outline" />
          <AppText variant="micro" tone="muted">
            {lastGuide.source.lastVerifiedDate}
          </AppText>
        </View>
        <AppText variant="heading">{getGuideTitle(lastGuide)}</AppText>
        <AppText variant="caption" tone="secondary">
          {lastGuide.summary}
        </AppText>
      </AppCard>

      {/* Frequently Used Government Services */}
      <SectionHeader
        title={t.home.quickServices}
        actionLabel="View All"
        onActionPress={() => router.push('/services')}
      />
      <View style={styles.stack}>
        {featuredServices.map((srv) => (
          <AppCard
            key={srv.id}
            onPress={() => router.push(`/service/${srv.id}` as never)}
          >
            <View style={styles.rowBetween}>
              <StatusBadge label={srv.category} tone="neutral" />
              <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
            </View>
            <AppText variant="subheading">{getServiceTitle(srv)}</AppText>
            <AppText variant="caption" tone="secondary" numberOfLines={2}>
              {srv.overview}
            </AppText>
          </AppCard>
        ))}
      </View>

      {/* Nearby Government Offices */}
      <SectionHeader
        title={t.home.nearbyOffices}
        actionLabel="Directory"
        onActionPress={() => router.push('/offices')}
      />
      <AppCard onPress={() => router.push('/offices')}>
        <View style={styles.officeRow}>
          <Ionicons name="business-outline" size={24} color={colors.secondary} />
          <View style={styles.flex1}>
            <AppText variant="subheading">Find the Right Office First</AppText>
            <AppText variant="caption" tone="secondary">
              Village Panchayat, BDO, Taluk / e-Sevai, CRSTN, and District Grievance contacts.
            </AppText>
          </View>
        </View>
      </AppCard>

      {/* Recent Guides */}
      <SectionHeader
        title={t.home.recentGuides}
        actionLabel="All 15 Guides"
        onActionPress={() => router.push('/search')}
      />
      <View style={styles.chipRow}>
        {recentGuides.map((g) => (
          <Pressable
            key={g.id}
            onPress={() => router.push(`/guide/${g.id}` as never)}
            style={[
              styles.guidePill,
              { backgroundColor: colors.surfaceElevated, borderColor: colors.border },
            ]}
          >
            <Ionicons name="book-outline" size={15} color={colors.primary} />
            <AppText variant="caption" weight="600" numberOfLines={1}>
              {getGuideTitle(g)}
            </AppText>
          </Pressable>
        ))}
      </View>

      {/* Saved Checklists Preview */}
      <SectionHeader
        title={t.home.savedChecklists}
        actionLabel="Activity"
        onActionPress={() => router.push('/activity')}
      />
      {checklists.length === 0 ? (
        <AppCard variant="muted" onPress={() => router.push('/readiness')}>
          <AppText variant="caption" tone="secondary">
            No saved checklists yet. Open Document Readiness to check required proofs before visiting an office.
          </AppText>
        </AppCard>
      ) : (
        <AppCard onPress={() => router.push('/activity')}>
          <AppText variant="subheading">{checklists[0].serviceName}</AppText>
          <AppText variant="caption" tone="secondary">
            {checklists[0].items.filter((i) => i.ready).length} / {checklists[0].items.length} items ready
          </AppText>
        </AppCard>
      )}

      {/* Citizen Awareness Tip */}
      <InfoCallout
        tone="brand"
        icon="bulb-outline"
        title={t.home.awarenessTip}
        message={AWARENESS_TIPS[tipIndex]}
      />

      {/* Civic Learning & Digital Seva Academy */}
      <SectionHeader
        title="Civic Learning & Academy"
        actionLabel="Open Academy"
        onActionPress={() => router.push('/academy')}
      />
      <AppCard onPress={() => router.push('/academy')}>
        <View style={styles.officeRow}>
          <Ionicons name="school-outline" size={24} color={colors.secondary} />
          <View style={styles.flex1}>
            <AppText variant="subheading">Learn Rights, Quizzes & Digital Seva</AppText>
            <AppText variant="caption" tone="secondary">
              8 bite-sized lessons, interactive quizzes with mastery tracking, and official guides for UMANG, e-Sevai, DigiLocker, MyGov & CPGRAMS.
            </AppText>
          </View>
        </View>
      </AppCard>

      {/* Latest Verified Announcements */}
      <SectionHeader title={t.home.announcements} />
      <View style={styles.stack}>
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
      </View>

      {/* Village Development Highlights */}
      <SectionHeader
        title={t.home.development}
        actionLabel="Explore Village"
        onActionPress={() => router.push('/village')}
      />
      <AppCard variant="tinted" onPress={() => router.push('/village')}>
        <View style={styles.officeRow}>
          <Ionicons name="people-outline" size={24} color={colors.primary} />
          <View style={styles.flex1}>
            <AppText variant="subheading" tone="brand">
              Village Development & Gram Sabha Companion
            </AppText>
            <AppText variant="caption" tone="secondary">
              Explore GPDP plans, eGramSwaraj links, Gram Sabha question prep, personal notes, and privacy-safe issue map.
            </AppText>
          </View>
        </View>
      </AppCard>
      <View style={styles.stack}>
        {DEVELOPMENT_HIGHLIGHTS.map((dev) => (
          <AppCard key={dev.id}>
            <StatusBadge label={dev.area} tone="success" />
            <AppText variant="subheading">{dev.title}</AppText>
            <AppText variant="caption" tone="secondary">
              {dev.description}
            </AppText>
            <AppText variant="caption" tone="brand" weight="600">
              How to participate: {dev.howCitizensParticipate}
            </AppText>
            <SourceMetaCard source={dev.source} compact />
          </AppCard>
        ))}
      </View>

      <InfoCallout tone="warning" title="Gramvia Positioning" message={t.positioningNotice} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.lg },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  flex1: { flex: 1 },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  actionTile: {
    width: '48.5%',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.xs + 2,
  },
  tileIcon: {
    width: 38,
    height: 38,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  stack: { gap: SPACING.sm },
  officeRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.md },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  guidePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
  },
});

