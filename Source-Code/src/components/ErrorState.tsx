import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { AppButton } from '@/components/AppButton';
import { AppText } from '@/components/AppText';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';

export interface ErrorStateProps {
  title?: string;
  message: string;
  retryLabel?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'Something went wrong',
  message,
  retryLabel = 'Try Again',
  onRetry,
}: ErrorStateProps) {
  const { colors } = useAppTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.errorSoft, borderColor: colors.error },
      ]}
    >
      <Ionicons name="alert-circle" size={32} color={colors.error} />
      <AppText variant="heading" tone="error" style={styles.center}>
        {title}
      </AppText>
      <AppText variant="body" tone="primary" style={styles.center}>
        {message}
      </AppText>
      {onRetry ? (
        <AppButton label={retryLabel} onPress={onRetry} variant="danger" size="sm" />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: RADIUS.md,
    borderWidth: 1,
    padding: SPACING.xl,
    gap: SPACING.sm,
  },
  center: {
    textAlign: 'center',
  },
});

