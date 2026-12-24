import { Text } from 'react-native';
import type { TextProps } from 'react-native';

import { useAppTheme } from '@/theme/ThemeContext';
import { TYPOGRAPHY } from '@/theme/tokens';

export type TextVariant = keyof typeof TYPOGRAPHY;
export type TextTone =
  | 'primary'
  | 'secondary'
  | 'muted'
  | 'brand'
  | 'navy'
  | 'inverse'
  | 'success'
  | 'warning'
  | 'error'
  | 'info';

export interface AppTextProps extends TextProps {
  variant?: TextVariant;
  tone?: TextTone;
  weight?: '400' | '500' | '600' | '700' | '800';
}

export function AppText({
  variant = 'body',
  tone = 'primary',
  weight,
  style,
  children,
  ...rest
}: AppTextProps) {
  const { colors, scaleFont } = useAppTheme();
  const base = TYPOGRAPHY[variant];

  const toneColor: Record<TextTone, string> = {
    primary: colors.textPrimary,
    secondary: colors.textSecondary,
    muted: colors.textMuted,
    brand: colors.primary,
    navy: colors.secondary,
    inverse: colors.textInverse,
    success: colors.success,
    warning: colors.warning,
    error: colors.error,
    info: colors.info,
  };

  return (
    <Text
      style={[
        {
          fontSize: scaleFont(base.fontSize),
          lineHeight: scaleFont(base.lineHeight),
          fontWeight: weight ?? base.fontWeight,
          color: toneColor[tone],
        },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}

