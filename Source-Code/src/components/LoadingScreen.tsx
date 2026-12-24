import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { GramviaLogo } from '@/components/GramviaLogo';
import { useAppTheme } from '@/theme/ThemeContext';
import { SPACING } from '@/theme/tokens';

export interface LoadingScreenProps {
  message?: string;
  showLogo?: boolean;
}

export function LoadingScreen({ message = 'Loading...', showLogo = false }: LoadingScreenProps) {
  const { colors } = useAppTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {showLogo ? <GramviaLogo size={64} /> : null}
      <ActivityIndicator size="large" color={colors.primary} />
      <AppText variant="body" tone="secondary">
        {message}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.md,
    padding: SPACING.xxl,
  },
});

