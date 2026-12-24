import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { StyleSheet, Text, View } from 'react-native';

import { useAppTheme } from '@/theme/ThemeContext';
import { SPACING } from '@/theme/tokens';

interface GramviaLogoProps {
  size?: number;
  showWordmark?: boolean;
  subtitle?: string;
}

export function GramviaLogo({ size = 44, showWordmark = false, subtitle }: GramviaLogoProps) {
  const { colors, scaleFont } = useAppTheme();

  return (
    <View style={styles.row} accessible accessibilityLabel="Gramvia logo">
      <Svg width={size} height={size} viewBox="0 0 64 64">
        <Rect x="2" y="2" width="60" height="60" rx="16" fill={colors.primary} />
        <Path
          d="M14 40C14 27 22 18 32 14C42 18 50 27 50 40C50 45 45 49 32 49C19 49 14 45 14 40Z"
          fill={colors.surfaceElevated}
          fillOpacity={0.95}
        />
        <Path d="M32 19L39 36L32 33L25 36L32 19Z" fill={colors.secondary} />
        <Circle cx="32" cy="40" r="3.5" fill={colors.accent} />
      </Svg>
      {showWordmark ? (
        <View style={styles.wordmark}>
          <Text
            style={[
              styles.title,
              { color: colors.primaryDark, fontSize: scaleFont(21), lineHeight: scaleFont(25) },
            ]}
          >
            Gramvia
          </Text>
          {subtitle ? (
            <Text
              style={[
                styles.subtitle,
                { color: colors.textSecondary, fontSize: scaleFont(11.5) },
              ]}
              numberOfLines={1}
            >
              {subtitle}
            </Text>
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  wordmark: {
    flexShrink: 1,
  },
  title: {
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  subtitle: {
    fontWeight: '500',
  },
});

