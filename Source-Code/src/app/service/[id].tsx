import * as Linking from 'expo-linking';
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppText,
  EmptyState,
  ReadAloudBar,
  SectionHeader,
  SourceMetaCard,
  StatusBadge,
} from '@/components';
import { GOVERNMENT_SERVICES } from '@/data/services';
import { useI18n } from '@/i18n/I18nContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { SPACING } from '@/theme/tokens';

export default function ServiceDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useAppTheme();
  const { language, t } = useI18n();

  const service = GOVERNMENT_SERVICES.find((s) => s.id === id);

  if (!service) {
    return (
      <View style={[styles.root, { backgroundColor: colors.background }]}>
        <AppHeader title="Service Not Found" showBack />
        <View style={styles.content}>
          <EmptyState
            title="Service unavailable"
            description="Could not find details for the requested service."
            actionLabel="Go to Services"
            onActionPress={() => router.replace('/services')}
          />
        </View>
      </View>
    );
  }

  const title =
    language === 'ta' ? service.nameTa : language === 'hi' ? service.nameHi : service.name;

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader title={title} subtitle={service.category} showBack />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SourceMetaCard source={service.source} />
        <ReadAloudBar text={`${title}. ${service.overview}. Steps: ${service.steps.join('. ')}`} />

        <AppCard variant="tinted">
          <StatusBadge label={service.applicationMethod} tone="primary" />
          <AppText variant="body">{service.overview}</AppText>
          <View style={styles.btnRow}>
            <AppButton
              label={t.common.openPortal}
              size="sm"
              icon="open-outline"
              onPress={() => void Linking.openURL(service.officialApplicationUrl)}
            />
            <AppButton
              label="Readiness Check"
              size="sm"
              variant="secondary"
              icon="clipboard-outline"
              onPress={() => router.push(`/readiness?serviceId=${service.id}` as never)}
            />
          </View>
        </AppCard>

        <AppCard>
          <SectionHeader title="Eligibility" />
          {service.eligibility.map((e) => (
            <AppText key={e} variant="body" tone="secondary">
              • {e}
            </AppText>
          ))}
        </AppCard>

        <AppCard>
          <SectionHeader title="Required Documents" />
          {service.documents.map((d) => (
            <AppText key={d} variant="body" tone="secondary">
              • {d}
            </AppText>
          ))}
        </AppCard>

        <AppCard>
          <SectionHeader title="Step-by-Step Procedure" />
          {service.steps.map((step, idx) => (
            <AppText key={step} variant="body" tone="secondary">
              {idx + 1}. {step}
            </AppText>
          ))}
        </AppCard>

        <AppCard>
          <SectionHeader title="Authority, Fees & Timeline" />
          <AppText variant="bodyStrong" tone="navy">
            {service.responsibleAuthority}
          </AppText>
          <AppText variant="caption" tone="secondary">
            Fees: {service.feesNote}
          </AppText>
          <AppText variant="caption" tone="secondary">
            Timeline: {service.timelineNote}
          </AppText>
        </AppCard>

        {service.faqs.length > 0 ? (
          <AppCard>
            <SectionHeader title="Frequently Asked Questions" />
            {service.faqs.map((faq) => (
              <View key={faq.question} style={styles.faq}>
                <AppText variant="subheading">{faq.question}</AppText>
                <AppText variant="caption" tone="secondary">
                  {faq.answer}
                </AppText>
              </View>
            ))}
          </AppCard>
        ) : null}

        {service.relatedGuideId ? (
          <AppButton
            label="Open Detailed Interactive Guide"
            variant="outline"
            icon="book-outline"
            fullWidth
            onPress={() => router.push(`/guide/${service.relatedGuideId}` as never)}
          />
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxxl },
  btnRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  faq: { gap: 2, paddingTop: 4 },
});

