import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppText,
  EmptyState,
  InfoCallout,
  ReadAloudBar,
  SectionHeader,
  SourceMetaCard,
  StatusBadge,
} from '@/components';
import { PANCHAYAT_GUIDES } from '@/data/panchayatGuides';
import { GOVERNMENT_SERVICES } from '@/data/services';
import { useI18n } from '@/i18n/I18nContext';
import { useAppStore } from '@/store/AppContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { SPACING } from '@/theme/tokens';

export default function GuideDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useAppTheme();
  const { language } = useI18n();
  const { recordGuideVisit } = useAppStore();
  const [checkedSteps, setCheckedSteps] = useState<number[]>([]);

  const guide = PANCHAYAT_GUIDES.find((g) => g.id === id);

  useEffect(() => {
    if (guide) {
      recordGuideVisit(guide.id);
    }
  }, [guide, recordGuideVisit]);

  if (!guide) {
    return (
      <View style={[styles.root, { backgroundColor: colors.background }]}>
        <AppHeader title="Guide Not Found" showBack />
        <View style={styles.content}>
          <EmptyState
            title="Guide unavailable"
            description="Could not locate the requested Panchayat guide."
            actionLabel="Browse Services"
            onActionPress={() => router.replace('/services')}
          />
        </View>
      </View>
    );
  }

  const title =
    language === 'ta' ? guide.topicNameTa : language === 'hi' ? guide.topicNameHi : guide.topicName;
  const relatedServices = GOVERNMENT_SERVICES.filter((s) => guide.relatedServiceIds.includes(s.id));

  const toggleStep = (idx: number) => {
    setCheckedSteps((prev) => (prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]));
  };

  const speakBody = `${title}. ${guide.inSimpleWords}. Steps: ${guide.applicationProcedure.join('. ')}`;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader title={title} subtitle="Interactive Citizen Guide" showBack />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SourceMetaCard source={guide.source} />
        <ReadAloudBar text={speakBody} label="Read this guide aloud" />

        {/* 1. In Simple Words */}
        <AppCard variant="tinted">
          <SectionHeader title="1. In Simple Words" />
          <AppText variant="body">{guide.inSimpleWords}</AppText>
        </AppCard>

        {/* 2. Who Can Apply? */}
        <AppCard>
          <SectionHeader title="2. Who Can Apply?" />
          {guide.whoCanApply.map((item) => (
            <AppText key={item} variant="body" tone="secondary">
              • {item}
            </AppText>
          ))}
        </AppCard>

        {/* 3. Required Documents */}
        <AppCard>
          <SectionHeader title="3. Required Documents" />
          {guide.requiredDocuments.map((doc) => (
            <AppText key={doc} variant="body" tone="secondary">
              • {doc}
            </AppText>
          ))}
          <AppButton
            label="Check Document Readiness"
            size="sm"
            variant="outline"
            icon="clipboard-outline"
            onPress={() => router.push('/readiness')}
          />
        </AppCard>

        {/* 4. Step-by-Step Process (Interactive Walkthrough) */}
        <AppCard>
          <SectionHeader
            title="4. Step-by-Step Process"
            subtitle={`Tap steps to track your progress (${checkedSteps.length}/${guide.applicationProcedure.length})`}
          />
          {guide.applicationProcedure.map((step, idx) => {
            const done = checkedSteps.includes(idx);
            return (
              <AppButton
                key={step}
                label={`${done ? '✓' : idx + 1}. ${step}`}
                variant={done ? 'primary' : 'outline'}
                size="sm"
                fullWidth
                onPress={() => toggleStep(idx)}
              />
            );
          })}
        </AppCard>

        {/* 5. Where to Apply? */}
        <AppCard>
          <SectionHeader title="5. Where to Apply?" />
          <AppText variant="bodyStrong" tone="navy">
            {guide.responsibleOffice}
          </AppText>
          <AppText variant="caption" tone="secondary">
            {guide.whereToApply}
          </AppText>
        </AppCard>

        {/* 6. Expected Timeline & 7. Official Fees */}
        <AppCard>
          <SectionHeader title="6. Expected Timeline" />
          <AppText variant="body" tone="secondary">
            {guide.expectedTimeline}
          </AppText>
          <SectionHeader title="7. Official Fees" />
          <AppText variant="body" tone="secondary">
            {guide.officialFees}
          </AppText>
        </AppCard>

        {/* 8. Common Mistakes & Rejection Reasons */}
        <AppCard>
          <SectionHeader title="8. Common Mistakes" />
          {guide.commonMistakes.map((m) => (
            <AppText key={m} variant="body" tone="warning">
              • {m}
            </AppText>
          ))}
          <SectionHeader title="Common Rejection Reasons" />
          {guide.commonRejectionReasons.map((r) => (
            <AppText key={r} variant="caption" tone="error">
              • {r}
            </AppText>
          ))}
        </AppCard>

        {/* 9. What Happens Next? */}
        <AppCard>
          <SectionHeader title="9. What Happens Next?" />
          <AppText variant="body" tone="secondary">
            {guide.whatHappensNext}
          </AppText>
        </AppCard>

        {/* Real-Life Scenario */}
        <AppCard variant="muted">
          <StatusBadge label="Real-Life Scenario" tone="info" icon="people-outline" />
          <AppText variant="subheading">{guide.realLifeScenario.title}</AppText>
          <AppText variant="caption" tone="secondary">
            Situation: {guide.realLifeScenario.situation}
          </AppText>
          <AppText variant="caption" tone="primary">
            Action taken: {guide.realLifeScenario.actionTaken}
          </AppText>
          <AppText variant="caption" tone="success" weight="600">
            Result: {guide.realLifeScenario.outcomeNote}
          </AppText>
        </AppCard>

        {/* Sample Application */}
        <AppCard>
          <SectionHeader title="Sample Application Format" />
          <AppText variant="subheading">{guide.sampleApplicationTitle}</AppText>
          <InfoCallout tone="info" message={guide.sampleApplicationBody} />
          <AppButton
            label="Customize in Letter Generator"
            size="sm"
            icon="create-outline"
            onPress={() => router.push('/letters')}
          />
        </AppCard>

        {/* 10. Related Services */}
        {relatedServices.length > 0 ? (
          <View style={styles.stack}>
            <SectionHeader title="10. Related Services" />
            {relatedServices.map((srv) => (
              <AppCard key={srv.id} onPress={() => router.push(`/service/${srv.id}` as never)}>
                <AppText variant="subheading">{srv.name}</AppText>
                <AppText variant="caption" tone="secondary">
                  {srv.overview}
                </AppText>
              </AppCard>
            ))}
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxxl },
  stack: { gap: SPACING.sm },
});

