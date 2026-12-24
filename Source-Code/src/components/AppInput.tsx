import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, TextInput, View } from 'react-native';
import type { TextInputProps } from 'react-native';

import { AppText } from '@/components/AppText';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';

export interface AppInputProps extends TextInputProps {
  label?: string;
  helperText?: string;
  errorText?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
}

export function AppInput({
  label,
  helperText,
  errorText,
  leftIcon,
  style,
  multiline,
  ...rest
}: AppInputProps) {
  const { colors, scaleFont, isHighContrast } = useAppTheme();

  return (
    <View style={styles.wrapper}>
      {label ? (
        <AppText variant="caption" weight="700" tone="primary">
          {label}
        </AppText>
      ) : null}
      <View
        style={[
          styles.inputBox,
          {
            backgroundColor: colors.surfaceElevated,
            borderColor: errorText
              ? colors.error
              : isHighContrast
                ? colors.borderStrong
                : colors.border,
            borderWidth: isHighContrast || errorText ? 2 : 1,
            alignItems: multiline ? 'flex-start' : 'center',
            minHeight: multiline ? 96 : 48,
          },
        ]}
      >
        {leftIcon ? (
          <Ionicons
            name={leftIcon}
            size={18}
            color={colors.textMuted}
            style={multiline ? styles.iconMultiline : undefined}
          />
        ) : null}
        <TextInput
          placeholderTextColor={colors.textMuted}
          multiline={multiline}
          textAlignVertical={multiline ? 'top' : 'center'}
          style={[
            styles.input,
            {
              color: colors.textPrimary,
              fontSize: scaleFont(15),
              minHeight: multiline ? 76 : 44,
            },
            style,
          ]}
          {...rest}
        />
      </View>
      {errorText ? (
        <AppText variant="micro" tone="error">
          {errorText}
        </AppText>
      ) : helperText ? (
        <AppText variant="micro" tone="muted">
          {helperText}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: SPACING.xs,
  },
  inputBox: {
    flexDirection: 'row',
    borderRadius: RADIUS.sm,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    gap: SPACING.sm,
  },
  iconMultiline: {
    marginTop: SPACING.sm,
  },
  input: {
    flex: 1,
    paddingVertical: SPACING.xs,
  },
});

