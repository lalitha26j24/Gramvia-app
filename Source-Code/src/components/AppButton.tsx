import { Ionicons } from '@expo/vector-icons';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

import { AppText } from '@/components/AppText';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface AppButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityHint?: string;
}

export function AppButton({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
  accessibilityHint,
}: AppButtonProps) {
  const { colors, isHighContrast } = useAppTheme();

  const backgroundMap: Record<ButtonVariant, string> = {
    primary: colors.primary,
    secondary: colors.secondary,
    outline: 'transparent',
    ghost: 'transparent',
    danger: colors.error,
  };

  const borderMap: Record<ButtonVariant, string> = {
    primary: colors.primary,
    secondary: colors.secondary,
    outline: isHighContrast ? colors.borderStrong : colors.primary,
    ghost: 'transparent',
    danger: colors.error,
  };

  const textColorMap: Record<ButtonVariant, string> = {
    primary: colors.textInverse,
    secondary: colors.textInverse,
    outline: colors.primary,
    ghost: colors.primary,
    danger: colors.textInverse,
  };

  const paddingMap: Record<ButtonSize, { pv: number; ph: number; minH: number }> = {
    sm: { pv: SPACING.xs + 2, ph: SPACING.md, minH: 38 },
    md: { pv: SPACING.sm + 2, ph: SPACING.lg, minH: 46 },
    lg: { pv: SPACING.md + 2, ph: SPACING.xl, minH: 52 },
  };

  const isDisabled = disabled || loading;
  const pad = paddingMap[size];

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: backgroundMap[variant],
          borderColor: borderMap[variant],
          borderWidth: variant === 'ghost' ? 0 : isHighContrast ? 2 : 1,
          paddingVertical: pad.pv,
          paddingHorizontal: pad.ph,
          minHeight: pad.minH,
          opacity: isDisabled ? 0.5 : pressed ? 0.85 : 1,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        style,
      ]}
    >
      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator size="small" color={textColorMap[variant]} />
        ) : icon ? (
          <Ionicons name={icon} size={size === 'sm' ? 16 : 19} color={textColorMap[variant]} />
        ) : null}
        <AppText
          variant={size === 'sm' ? 'caption' : 'bodyStrong'}
          style={{ color: textColorMap[variant] }}
          weight="700"
        >
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: RADIUS.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs + 2,
  },
});

