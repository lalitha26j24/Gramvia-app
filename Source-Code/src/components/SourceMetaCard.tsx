import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { InfoCallout } from '@/components/InfoCallout';
import { StatusBadge } from '@/components/StatusBadge';
import { useI18n } from '@/i18n/I18nContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';
import type { SourceVerification } from '@/types/civic';
import { getVerificationWarning } from '@/utils/verification';

export interface SourceMetaCardProps {
  source: SourceVerification;
  compact?: boolean;
}

export function SourceMetaCard({ source, compact = false }: SourceMetaCardProps) {
  const { colors } = useAppTheme();
  const { t } = useI18n();
  const warning = getVerificationWarning(source);
  const isOfficial = source.type === 'official';

  const handleOpenLink = () => {
    if (source.sourceUrl) {
      void Linking.openURL(source.sourceUrl);
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isOfficial ? colors.secondarySoft : colors.surface,
          borderColor: isOfficial ? colors.secondary : colors.border,
        },
      ]}
    >
      <View style={styles.topRow}>
        <StatusBadge
          label={isOfficial ? t.common.officialSource : t.common.generalGuidance}
          tone={isOfficial ? 'secondary' : 'neutral'}
          icon={isOfficial ? 'shield-checkmark-outline' : 'bulb-outline'}
        />
        <AppText variant="micro" tone="muted">
          {t.common.lastVerified}: {source.lastVerifiedDate}
        </AppText>
      </View>

      {!compact ? (
        <AppText variant="caption" tone="primary" weight="600">
          {source.sourceName}
        </AppText>
      ) : null}

      {source.sourceUrl && !compact ? (
        <Pressable
          onPress={handleOpenLink}
          accessibilityRole="link"
          accessibilityLabel={`Open ${source.sourceName}`}
          style={styles.linkRow}
        >
          <Ionicons name="open-outline" size={14} color={colors.secondary} />
          <AppText variant="caption" tone="navy" weight="700" numberOfLines={1} style={styles.url}>
            {source.sourceUrl}
          </AppText>
        </Pressable>
      ) : null}

      {warning ? <InfoCallout tone="warning" title="Re-verification Notice" message={warning} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    padding: SPACING.md,
    gap: SPACING.xs + 2,
  },
  topRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.xs,
  },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  url: {
    flexShrink: 1,
    textDecorationLine: 'underline',
  },
});

