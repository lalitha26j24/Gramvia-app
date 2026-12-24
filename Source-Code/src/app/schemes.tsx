import * as Linking from 'expo-linking';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppText,
  InfoCallout,
  SectionHeader,
  SourceMetaCard,
  StatusBadge,
} from '@/components';
import {
  GOVERNMENT_SCHEMES,
  SCHEME_CATEGORIES,
  matchPotentialSchemes,
  type EligibilityAnswers,
} from '@/data/schemes';
import { useI18n } from '@/i18n/I18nContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';
import type { SchemeCategory } from '@/types/civic';

const PROFILE_GROUPS: readonly { key: EligibilityAnswers['group']; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'farmer', label: 'Farmer' },
  { key: 'student', label: 'Student' },
  { key: 'woman', label: 'Woman' },
  { key: 'senior', label: 'Senior Citizen' },
  { key: 'disability', label: 'Disability' },
  { key: 'rural', label: 'Rural Household' },
  { key: 'worker', label: 'Worker' },
];

export default function SchemesScreen() {
  const { colors } = useAppTheme();
  const { language } = useI18n();

  const [category, setCategory] = useState<SchemeCategory | 'All'>('All');
  const [group, setGroup] = useState<EligibilityAnswers['group']>('all');
  const [lowIncome, setLowIncome] = useState(false);
  const [housingNeed, setHousingNeed] = useState(false);

  const schemes = useMemo(() => {
    const matched = matchPotentialSchemes({ group, lowIncome, housingNeed });
    if (category === 'All') return matched;
    return matched.filter((s) => s.category === category);
  }, [group, lowIncome, housingNeed, category]);

  const getTitle = (s: (typeof GOVERNMENT_SCHEMES)[number]) =>
    language === 'ta' ? s.nameTa : language === 'hi' ? s.nameHi : s.name;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader
        title="Government Schemes"
        subtitle={`${SCHEME_CATEGORIES.length} categories • Verified official links`}
        showBack
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <InfoCallout
          tone="warning"
          title="Eligibility Disclaimer"
          message="Gramvia recommends potentially relevant schemes for awareness only. It NEVER guarantees eligibility or government approval. Verify latest notifications directly on official portals."
        />

        {/* Eligibility Finder */}
        <AppCard>
          <SectionHeader
            title="Simple Eligibility Finder"
            subtitle="Choose options below to highlight relevant schemes."
          />
          <View style={styles.chipRow}>
            {PROFILE_GROUPS.map((g) => {
              const active = group === g.key;
              return (
                <Pressable
                  key={g.key}
                  onPress={() => setGroup(g.key)}
                  style={[
                    styles.chip,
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
                    {g.label}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
          <View style={styles.switchRow}>
            <AppText variant="caption" style={styles.flex1}>
              Looking for income-limited welfare support
            </AppText>
            <Switch value={lowIncome} onValueChange={setLowIncome} />
          </View>
          <View style={styles.switchRow}>
            <AppText variant="caption" style={styles.flex1}>
              Looking for rural housing assistance
            </AppText>
            <Switch value={housingNeed} onValueChange={setHousingNeed} />
          </View>
        </AppCard>

        {/* Category filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hList}>
          {(['All', ...SCHEME_CATEGORIES] as const).map((cat) => {
            const active = category === cat;
            return (
              <Pressable
                key={cat}
                onPress={() => setCategory(cat)}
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

        <SectionHeader title={`Potentially Relevant Schemes (${schemes.length})`} />
        {schemes.map((sc) => (
          <AppCard key={sc.id}>
            <StatusBadge label={sc.category} tone="primary" />
            <AppText variant="heading">{getTitle(sc)}</AppText>
            <AppText variant="body" tone="secondary">
              {sc.description}
            </AppText>
            <AppText variant="caption" weight="700">
              Benefits: <AppText variant="caption" tone="secondary">{sc.benefits}</AppText>
            </AppText>
            <AppText variant="caption" weight="700">
              Key Eligibility Criteria:
            </AppText>
            {sc.eligibilityCriteria.map((c) => (
              <AppText key={c} variant="caption" tone="secondary">
                • {c}
              </AppText>
            ))}
            <AppText variant="caption" weight="700">
              Documents: <AppText variant="caption" tone="secondary">{sc.requiredDocuments.join(', ')}</AppText>
            </AppText>
            <AppText variant="micro" tone="navy">
              Authority: {sc.responsibleAuthority}
            </AppText>
            <AppButton
              label="Open Official Website"
              size="sm"
              variant="outline"
              icon="open-outline"
              onPress={() => void Linking.openURL(sc.officialWebsite)}
            />
            <SourceMetaCard source={sc.source} compact />
          </AppCard>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxxl },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs + 2 },
  hList: { gap: SPACING.xs + 2, paddingRight: SPACING.md },
  chip: {
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  flex1: { flex: 1 },
});

