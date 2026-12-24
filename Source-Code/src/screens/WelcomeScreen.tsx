import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { InfoBadge } from '@/components/InfoBadge';
import { APP_INFO } from '@/constants/app';
import { CORE_CAPABILITIES } from '@/constants/capabilities';
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '@/theme/tokens';
import { formatAppIdentity } from '@/utils/formatting';

export function WelcomeScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.heroCard}>
        <InfoBadge label={APP_INFO.initialRegion} tone="primary" />
        <Text style={styles.appName} accessibilityRole="header">
          {APP_INFO.name}
        </Text>
        <Text style={styles.tagline}>{APP_INFO.tagline}</Text>
        <Text style={styles.version}>{formatAppIdentity(APP_INFO.name, APP_INFO.version)}</Text>
      </View>

      <View style={styles.noticeCard}>
        <InfoBadge label="Important Positioning" tone="warning" />
        <Text style={styles.noticeText}>{APP_INFO.positioning}</Text>
      </View>

      <Text style={styles.sectionTitle} accessibilityRole="header">
        Core Pillars
      </Text>

      <View style={styles.grid}>
        {CORE_CAPABILITIES.map((item) => (
          <View key={item.id} style={styles.capabilityCard}>
            <Text style={styles.capabilityTitle}>{item.title}</Text>
            <Text style={styles.capabilityDescription}>{item.description}</Text>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <InfoBadge label="Phase 1 Baseline Ready" tone="info" />
        <Text style={styles.footerText}>
          Future expansion: {APP_INFO.futureExpansion}. Official government sources and
          last-verified dates are required on all civic records.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SPACING.lg,
    gap: SPACING.lg,
  },
  heroCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.xl,
    gap: SPACING.sm,
  },
  appName: {
    ...TYPOGRAPHY.display,
    color: COLORS.primaryDark,
    marginTop: SPACING.xs,
  },
  tagline: {
    ...TYPOGRAPHY.heading,
    color: COLORS.textPrimary,
  },
  version: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
  noticeCard: {
    backgroundColor: COLORS.warningSoft,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.accent,
    padding: SPACING.lg,
    gap: SPACING.sm,
  },
  noticeText: {
    ...TYPOGRAPHY.body,
    color: COLORS.textPrimary,
  },
  sectionTitle: {
    ...TYPOGRAPHY.title,
    color: COLORS.textPrimary,
  },
  grid: {
    gap: SPACING.md,
  },
  capabilityCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.lg,
    gap: SPACING.xs,
  },
  capabilityTitle: {
    ...TYPOGRAPHY.bodyStrong,
    color: COLORS.primaryDark,
  },
  capabilityDescription: {
    ...TYPOGRAPHY.body,
    color: COLORS.textSecondary,
  },
  footer: {
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    gap: SPACING.sm,
    marginBottom: SPACING.lg,
  },
  footerText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
});
