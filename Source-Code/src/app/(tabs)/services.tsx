import { Ionicons } from '@expo/vector-icons';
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
  SectionHeader,
  SourceMetaCard,
  StatusBadge,
} from '@/components';
import { PANCHAYAT_GUIDES } from '@/data/panchayatGuides';
import {
  GOVERNMENT_SERVICES,
  SERVICE_CATEGORIES,
  SMART_SERVICE_JOURNEYS,
} from '@/data/services';
import { useI18n } from '@/i18n/I18nContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';
import type { ServiceCategory } from '@/types/civic';

export default function ServicesScreen() {
  const { colors } = useAppTheme();
  const { language } = useI18n();
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | 'All'>('All');
  const [filterText, setFilterText] = useState('');
  const [showGuides, setShowGuides] = useState(false);

  const filteredServices = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return GOVERNMENT_SERVICES.filter((srv) => {
      const catMatch = selectedCategory === 'All' || srv.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return [srv.name, srv.nameTa, srv.nameHi, srv.overview, ...srv.keywords]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [selectedCategory, filterText]);

  const getTitle = (s: (typeof GOVERNMENT_SERVICES)[number]) =>
    language === 'ta' ? s.nameTa : language === 'hi' ? s.nameHi : s.name;

  const getGuideTitle = (g: (typeof PANCHAYAT_GUIDES)[number]) =>
    language === 'ta' ? g.topicNameTa : language === 'hi' ? g.topicNameHi : g.topicName;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader
        title="Services & Guides"
        subtitle="10 categories • 15 Panchayat guides"
        rightSlot={
          <AppButton
            label="Schemes"
            size="sm"
            variant="secondary"
            onPress={() => router.push('/schemes')}
          />
        }
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <AppInput
          placeholder="Filter services (e.g., tax, water, birth)..."
          leftIcon="search-outline"
          value={filterText}
          onChangeText={setFilterText}
        />

        {/* Toggle Services vs All 15 Panchayat Guides */}
        <View style={styles.toggleRow}>
          <AppButton
            label={`Services (${GOVERNMENT_SERVICES.length})`}
            size="sm"
            variant={!showGuides ? 'primary' : 'outline'}
            onPress={() => setShowGuides(false)}
          />
          <AppButton
            label={`Panchayat Guides (${PANCHAYAT_GUIDES.length})`}
            size="sm"
            variant={showGuides ? 'primary' : 'outline'}
            onPress={() => setShowGuides(true)}
          />
        </View>

        {!showGuides ? (
          <>
            {/* Smart Service Journey */}
            <SectionHeader
              title="Smart Service Journey"
              subtitle="Pick your actual situation — no official name needed."
            />
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hList}>
              {SMART_SERVICE_JOURNEYS.map((j) => (
                <Pressable
                  key={j.id}
                  onPress={() => router.push(`/service/${j.likelyServiceId}` as never)}
                  style={[
                    styles.journeyCard,
                    { backgroundColor: colors.secondarySoft, borderColor: colors.secondary },
                  ]}
                >
                  <Ionicons name="compass-outline" size={20} color={colors.secondary} />
                  <AppText variant="caption" weight="700" tone="navy">
                    {j.problemLabel}
                  </AppText>
                  <AppText variant="micro" tone="secondary" numberOfLines={2}>
                    {j.why}
                  </AppText>
                </Pressable>
              ))}
            </ScrollView>

            {/* Category Filter Chips */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hChips}>
              {(['All', ...SERVICE_CATEGORIES] as const).map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <Pressable
                    key={cat}
                    onPress={() => setSelectedCategory(cat)}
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

            {/* Services List */}
            {filteredServices.length === 0 ? (
              <EmptyState
                title="No matching services"
                description="Try another keyword or clear the category filter."
                actionLabel="Reset Filters"
                onActionPress={() => {
                  setSelectedCategory('All');
                  setFilterText('');
                }}
              />
            ) : (
              <View style={styles.stack}>
                {filteredServices.map((srv) => (
                  <AppCard
                    key={srv.id}
                    onPress={() => router.push(`/service/${srv.id}` as never)}
                  >
                    <View style={styles.rowBetween}>
                      <StatusBadge label={srv.category} tone="primary" />
                      <Ionicons name="arrow-forward" size={18} color={colors.primary} />
                    </View>
                    <AppText variant="heading">{getTitle(srv)}</AppText>
                    <AppText variant="caption" tone="secondary">
                      {srv.overview}
                    </AppText>
                    <AppText variant="micro" tone="navy">
                      Authority: {srv.responsibleAuthority}
                    </AppText>
                    <SourceMetaCard source={srv.source} compact />
                  </AppCard>
                ))}
              </View>
            )}
          </>
        ) : (
          <View style={styles.stack}>
            <SectionHeader
              title="Panchayat Knowledge Database"
              subtitle="Verified citizen guides covering all 15 essential village governance topics."
            />
            {PANCHAYAT_GUIDES.map((g, idx) => (
              <AppCard key={g.id} onPress={() => router.push(`/guide/${g.id}` as never)}>
                <View style={styles.rowBetween}>
                  <StatusBadge label={`Guide ${idx + 1}`} tone="secondary" />
                  <Ionicons name="book-outline" size={18} color={colors.secondary} />
                </View>
                <AppText variant="heading">{getGuideTitle(g)}</AppText>
                <AppText variant="caption" tone="secondary">
                  {g.summary}
                </AppText>
                <SourceMetaCard source={g.source} compact />
              </AppCard>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.lg, paddingBottom: SPACING.xxxl },
  toggleRow: { flexDirection: 'row', gap: SPACING.sm, flexWrap: 'wrap' },
  hList: { gap: SPACING.sm, paddingRight: SPACING.md },
  journeyCard: {
    width: 240,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.xs,
  },
  hChips: { gap: SPACING.xs + 2, paddingRight: SPACING.md },
  chip: {
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
  },
  stack: { gap: SPACING.md },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
});

