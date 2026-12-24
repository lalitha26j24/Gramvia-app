import { Pressable, StyleSheet, View } from 'react-native';
import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SHADOWS, SPACING } from '@/theme/tokens';

export interface AppCardProps {
  children: ReactNode;
  onPress?: () => void;
  variant?: 'elevated' | 'muted' | 'outlined' | 'tinted';
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

export function AppCard({
  children,
  onPress,
  variant = 'elevated',
  style,
  accessibilityLabel,
}: AppCardProps) {
  const { colors, isHighContrast } = useAppTheme();

  const bgMap = {
    elevated: colors.surfaceElevated,
    muted: colors.surface,
    outlined: colors.surfaceElevated,
    tinted: colors.primarySoft,
  };

  const cardStyle: ViewStyle = {
    backgroundColor: bgMap[variant],
    borderColor: isHighContrast ? colors.borderStrong : variant === 'tinted' ? colors.primary : colors.border,
    borderWidth: isHighContrast ? 2 : 1,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    shadowColor: colors.shadowColor,
    ...(variant === 'elevated' && !isHighContrast ? SHADOWS.card : SHADOWS.none),
  };

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={({ pressed }) => [styles.base, cardStyle, pressed && styles.pressed, style]}
      >
        {children}
      </Pressable>
    );
  }

  return <View style={[styles.base, cardStyle, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  base: {
    gap: SPACING.sm,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.99 }],
  },
});

