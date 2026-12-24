import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';

export type BadgeTone = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info' | 'neutral';

export interface StatusBadgeProps {
  label: string;
  tone?: BadgeTone;
  icon?: keyof typeof Ionicons.glyphMap;
}

export function StatusBadge({ label, tone = 'primary', icon }: StatusBadgeProps) {
  const { colors, isHighContrast } = useAppTheme();

  const toneMap: Record<BadgeTone, { bg: string; border: string; fg: string }> = {
    primary: { bg: colors.primarySoft, border: colors.primary, fg: colors.primaryDark },
    secondary: { bg: colors.secondarySoft, border: colors.secondary, fg: colors.secondary },
    success: { bg: colors.successSoft, border: colors.success, fg: colors.success },
    warning: { bg: colors.warningSoft, border: colors.warning, fg: colors.warning },
    error: { bg: colors.errorSoft, border: colors.error, fg: colors.error },
    info: { bg: colors.infoSoft, border: colors.info, fg: colors.info },
    neutral: { bg: colors.surfaceMuted, border: colors.borderStrong, fg: colors.textSecondary },
  };

  const p = toneMap[tone];

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: p.bg,
          borderColor: p.border,
          borderWidth: isHighContrast ? 1.5 : 1,
        },
      ]}
      accessible
      accessibilityRole="text"
    >
      {icon ? <Ionicons name={icon} size={13} color={p.fg} /> : null}
      <AppText variant="micro" style={{ color: p.fg }} numberOfLines={1}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: RADIUS.pill,
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: SPACING.xs,
    gap: 4,
  },
});

