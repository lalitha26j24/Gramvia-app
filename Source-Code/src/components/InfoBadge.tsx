import { StyleSheet, Text, View } from 'react-native';

import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from '@/theme/tokens';

export interface InfoBadgeProps {
  label: string;
  tone?: 'primary' | 'info' | 'warning';
}

const TONE_STYLES = {
  primary: {
    container: { backgroundColor: COLORS.primarySoft, borderColor: COLORS.primary },
    text: { color: COLORS.primaryDark },
  },
  info: {
    container: { backgroundColor: COLORS.infoSoft, borderColor: COLORS.info },
    text: { color: COLORS.info },
  },
  warning: {
    container: { backgroundColor: COLORS.warningSoft, borderColor: COLORS.warning },
    text: { color: COLORS.warning },
  },
} as const;

export function InfoBadge({ label, tone = 'primary' }: InfoBadgeProps) {
  const palette = TONE_STYLES[tone];

  return (
    <View style={[styles.badge, palette.container]} accessible accessibilityRole="text">
      <Text style={[styles.label, palette.text]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
  },
  label: {
    ...TYPOGRAPHY.micro,
  },
});
