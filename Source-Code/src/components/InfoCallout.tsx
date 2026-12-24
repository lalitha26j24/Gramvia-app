import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';

export interface InfoCalloutProps {
  title?: string;
  message: string;
  tone?: 'info' | 'warning' | 'success' | 'error' | 'brand';
  icon?: keyof typeof Ionicons.glyphMap;
}

export function InfoCallout({ title, message, tone = 'info', icon }: InfoCalloutProps) {
  const { colors, isHighContrast } = useAppTheme();

  const map = {
    info: { bg: colors.infoSoft, border: colors.info, fg: colors.info, icon: 'information-circle' as const },
    warning: { bg: colors.warningSoft, border: colors.warning, fg: colors.warning, icon: 'warning' as const },
    success: { bg: colors.successSoft, border: colors.success, fg: colors.success, icon: 'checkmark-circle' as const },
    error: { bg: colors.errorSoft, border: colors.error, fg: colors.error, icon: 'alert-circle' as const },
    brand: { bg: colors.primarySoft, border: colors.primary, fg: colors.primary, icon: 'shield-checkmark' as const },
  };

  const p = map[tone];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: p.bg,
          borderColor: p.border,
          borderWidth: isHighContrast ? 2 : 1,
        },
      ]}
      accessible
      accessibilityRole="text"
    >
      <Ionicons name={icon ?? p.icon} size={20} color={p.fg} style={styles.icon} />
      <View style={styles.content}>
        {title ? (
          <AppText variant="caption" weight="700" style={{ color: p.fg }}>
            {title}
          </AppText>
        ) : null}
        <AppText variant="caption" tone="primary">
          {message}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: RADIUS.sm,
    padding: SPACING.md,
    gap: SPACING.sm,
    alignItems: 'flex-start',
  },
  icon: {
    marginTop: 2,
  },
  content: {
    flex: 1,
    gap: 2,
  },
});

