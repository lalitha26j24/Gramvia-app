import * as Linking from 'expo-linking';
import { ScrollView, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppText,
  InfoCallout,
  SourceMetaCard,
  StatusBadge,
} from '@/components';
import { GOVERNMENT_OFFICES } from '@/data/directory';
import { useAppStore } from '@/store/AppContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { SPACING } from '@/theme/tokens';

export default function OfficesScreen() {
  const { colors } = useAppTheme();
  const { profile } = useAppStore();

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader
        title="Nearby Government Offices"
        subtitle={`${profile.district} • ${profile.localBody}`}
        showBack
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <InfoCallout
          tone="info"
          message="Gramvia lists official office categories and verified portals instead of unverified phone numbers. Always confirm local timings on the office notice board."
        />

        {GOVERNMENT_OFFICES.map((office) => (
          <AppCard key={office.id}>
            <StatusBadge label={office.level} tone="secondary" icon="business-outline" />
            <AppText variant="heading">{office.name}</AppText>
            <AppText variant="caption" tone="secondary">
              {office.addressGuidance}
            </AppText>
            <AppText variant="caption" weight="700">
              Handles:
            </AppText>
            {office.handles.map((h) => (
              <AppText key={h} variant="caption" tone="secondary">
                • {h}
              </AppText>
            ))}
            <AppText variant="micro" tone="muted">
              Hours: {office.typicalHoursNote}
            </AppText>
            {office.officialPortalUrl ? (
              <AppButton
                label="Open Official Portal"
                size="sm"
                variant="outline"
                icon="open-outline"
                onPress={() => void Linking.openURL(office.officialPortalUrl!)}
              />
            ) : null}
            <SourceMetaCard source={office.source} compact />
          </AppCard>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxxl },
});

