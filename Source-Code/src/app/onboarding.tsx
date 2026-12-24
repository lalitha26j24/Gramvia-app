import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppButton, AppCard, AppInput, AppText, GramviaLogo, InfoCallout, StatusBadge } from '@/components';
import { INDIAN_STATES, LOCAL_BODY_TYPES, TAMIL_NADU_DISTRICTS } from '@/data/locations';
import { useI18n } from '@/i18n/I18nContext';
import { LANGUAGE_OPTIONS } from '@/i18n/translations';
import { useAppStore } from '@/store/AppContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING, type TextSizeScale, type ThemeMode } from '@/theme/tokens';

const TEXT_SIZES: readonly { key: TextSizeScale; label: string }[] = [
  { key: 'small', label: 'Small' },
  { key: 'normal', label: 'Normal' },
  { key: 'large', label: 'Large' },
  { key: 'xlarge', label: 'Extra Large' },
];

const THEME_MODES: readonly { key: ThemeMode; label: string }[] = [
  { key: 'light', label: 'Light' },
  { key: 'dark', label: 'Dark' },
  { key: 'high-contrast', label: 'High Contrast' },
];

export default function OnboardingScreen() {
  const insets = useSafeAreaInsets();
  const { colors, themeMode, setThemeMode, textSize, setTextSize } = useAppTheme();
  const { t, language, setLanguage } = useI18n();
  const { completeOnboarding, profile } = useAppStore();

  const [step, setStep] = useState(0);
  const [selectedState, setSelectedState] = useState(profile.state);
  const [selectedDistrict, setSelectedDistrict] = useState(profile.district);
  const [selectedLocalBody, setSelectedLocalBody] = useState(profile.localBody);
  const [displayName, setDisplayName] = useState('');

  const handleFinish = (asGuest: boolean) => {
    completeOnboarding({
      isGuest: asGuest,
      displayName: asGuest ? 'Citizen Guest' : displayName.trim() || 'Citizen User',
      state: selectedState,
      district: selectedDistrict,
      localBody: selectedLocalBody,
      registeredAt: asGuest ? undefined : new Date().toISOString(),
    });
    router.replace('/');
  };

  return (
    <View
      style={[
        styles.root,
        { backgroundColor: colors.background, paddingTop: insets.top + SPACING.lg },
      ]}
    >
      <View style={styles.topBar}>
        <GramviaLogo size={38} showWordmark subtitle={t.appName} />
        <View style={styles.dots}>
          {[0, 1, 2].map((idx) => (
            <View
              key={idx}
              style={[
                styles.dot,
                {
                  backgroundColor: idx === step ? colors.primary : colors.borderStrong,
                  width: idx === step ? 22 : 8,
                },
              ]}
            />
          ))}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {step === 0 ? (
          <View style={styles.section}>
            <StatusBadge label="Step 1 of 3 — Welcome" tone="primary" icon="leaf-outline" />
            <AppText variant="display" tone="brand">
              {t.onboarding.step1Title}
            </AppText>
            <AppText variant="body" tone="secondary">
              {t.onboarding.step1Body}
            </AppText>

            <AppCard variant="tinted">
              <AppText variant="heading" tone="brand">
                {t.tagline}
              </AppText>
              <AppText variant="caption" tone="primary">
                Tamil Nadu initial focus • Designed for all Indian States & UTs
              </AppText>
            </AppCard>

            <InfoCallout tone="warning" title="Important Notice" message={t.positioningNotice} />

            <View style={styles.featureList}>
              {[
                { icon: 'book-outline' as const, label: '15 verified Panchayat & citizen guides offline' },
                { icon: 'checkmark-done-outline' as const, label: 'Document readiness & letter drafts' },
                { icon: 'megaphone-outline' as const, label: 'Village issue reporting & official portal links' },
                { icon: 'shield-checkmark-outline' as const, label: 'No Aadhaar, OTP, or bank details stored' },
              ].map((item) => (
                <View key={item.label} style={styles.featureRow}>
                  <Ionicons name={item.icon} size={20} color={colors.primary} />
                  <AppText variant="body" style={styles.flex1}>
                    {item.label}
                  </AppText>
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {step === 1 ? (
          <View style={styles.section}>
            <StatusBadge label="Step 2 of 3 — Accessibility" tone="secondary" icon="text-outline" />
            <AppText variant="title">{t.onboarding.step2Title}</AppText>
            <AppText variant="body" tone="secondary">
              {t.onboarding.step2Body}
            </AppText>

            <AppCard>
              <AppText variant="subheading">Language / மொழி / भाषा</AppText>
              <View style={styles.chipRow}>
                {LANGUAGE_OPTIONS.map((opt) => (
                  <Pressable
                    key={opt.code}
                    onPress={() => setLanguage(opt.code)}
                    style={[
                      styles.chip,
                      {
                        backgroundColor:
                          language === opt.code ? colors.primary : colors.surface,
                        borderColor: language === opt.code ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    <AppText
                      variant="caption"
                      weight="700"
                      style={{ color: language === opt.code ? colors.textInverse : colors.textPrimary }}
                    >
                      {opt.native} ({opt.label})
                    </AppText>
                  </Pressable>
                ))}
              </View>
            </AppCard>

            <AppCard>
              <AppText variant="subheading">Text Size</AppText>
              <View style={styles.chipRow}>
                {TEXT_SIZES.map((s) => (
                  <Pressable
                    key={s.key}
                    onPress={() => setTextSize(s.key)}
                    style={[
                      styles.chip,
                      {
                        backgroundColor: textSize === s.key ? colors.secondary : colors.surface,
                        borderColor: textSize === s.key ? colors.secondary : colors.border,
                      },
                    ]}
                  >
                    <AppText
                      variant="caption"
                      weight="700"
                      style={{ color: textSize === s.key ? colors.textInverse : colors.textPrimary }}
                    >
                      {s.label}
                    </AppText>
                  </Pressable>
                ))}
              </View>
            </AppCard>

            <AppCard>
              <AppText variant="subheading">Display Theme</AppText>
              <View style={styles.chipRow}>
                {THEME_MODES.map((m) => (
                  <Pressable
                    key={m.key}
                    onPress={() => setThemeMode(m.key)}
                    style={[
                      styles.chip,
                      {
                        backgroundColor: themeMode === m.key ? colors.primary : colors.surface,
                        borderColor: themeMode === m.key ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    <AppText
                      variant="caption"
                      weight="700"
                      style={{ color: themeMode === m.key ? colors.textInverse : colors.textPrimary }}
                    >
                      {m.label}
                    </AppText>
                  </Pressable>
                ))}
              </View>
            </AppCard>
          </View>
        ) : null}

        {step === 2 ? (
          <View style={styles.section}>
            <StatusBadge label="Step 3 of 3 — Location" tone="info" icon="location-outline" />
            <AppText variant="title">{t.onboarding.step3Title}</AppText>
            <AppText variant="body" tone="secondary">
              {t.onboarding.step3Body}
            </AppText>

            <AppCard>
              <AppText variant="subheading">State</AppText>
              <View style={styles.chipRow}>
                {INDIAN_STATES.slice(0, 3).map((st) => (
                  <Pressable
                    key={st}
                    onPress={() => setSelectedState(st)}
                    style={[
                      styles.chip,
                      {
                        backgroundColor: selectedState === st ? colors.primary : colors.surface,
                        borderColor: selectedState === st ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    <AppText
                      variant="caption"
                      weight="700"
                      style={{ color: selectedState === st ? colors.textInverse : colors.textPrimary }}
                    >
                      {st}
                    </AppText>
                  </Pressable>
                ))}
              </View>
            </AppCard>

            <AppCard>
              <AppText variant="subheading">District (Tamil Nadu)</AppText>
              <View style={styles.chipRow}>
                {TAMIL_NADU_DISTRICTS.slice(0, 12).map((dist) => (
                  <Pressable
                    key={dist}
                    onPress={() => setSelectedDistrict(dist)}
                    style={[
                      styles.chip,
                      {
                        backgroundColor: selectedDistrict === dist ? colors.secondary : colors.surface,
                        borderColor: selectedDistrict === dist ? colors.secondary : colors.border,
                      },
                    ]}
                  >
                    <AppText
                      variant="micro"
                      style={{ color: selectedDistrict === dist ? colors.textInverse : colors.textPrimary }}
                    >
                      {dist}
                    </AppText>
                  </Pressable>
                ))}
              </View>
              <AppText variant="micro" tone="muted">
                All 38 Tamil Nadu districts are selectable inside Profile settings.
              </AppText>
            </AppCard>

            <AppCard>
              <AppText variant="subheading">Local Body Type</AppText>
              <View style={styles.chipRow}>
                {LOCAL_BODY_TYPES.map((lb) => (
                  <Pressable
                    key={lb}
                    onPress={() => setSelectedLocalBody(lb)}
                    style={[
                      styles.chip,
                      {
                        backgroundColor: selectedLocalBody === lb ? colors.primary : colors.surface,
                        borderColor: selectedLocalBody === lb ? colors.primary : colors.border,
                      },
                    ]}
                  >
                    <AppText
                      variant="micro"
                      style={{ color: selectedLocalBody === lb ? colors.textInverse : colors.textPrimary }}
                    >
                      {lb}
                    </AppText>
                  </Pressable>
                ))}
              </View>
            </AppCard>

            <AppCard>
              <AppInput
                label="Optional Display Name (Local Profile Only)"
                placeholder="Enter name if creating a local profile"
                value={displayName}
                onChangeText={setDisplayName}
                helperText="No mobile OTP, Aadhaar, or password required to browse essential guides."
              />
            </AppCard>
          </View>
        ) : null}
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            backgroundColor: colors.surfaceElevated,
            borderTopColor: colors.border,
            paddingBottom: Math.max(insets.bottom, SPACING.md),
          },
        ]}
      >
        {step > 0 ? (
          <AppButton label={t.common.back} variant="outline" onPress={() => setStep(step - 1)} />
        ) : (
          <AppButton label={t.onboarding.skipGuest} variant="ghost" onPress={() => handleFinish(true)} />
        )}
        {step < 2 ? (
          <AppButton label={t.onboarding.next} icon="arrow-forward" onPress={() => setStep(step + 1)} />
        ) : (
          <AppButton
            label={t.onboarding.getStarted}
            icon="checkmark-circle"
            onPress={() => handleFinish(!displayName.trim())}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  dots: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  scroll: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },
  section: {
    gap: SPACING.lg,
  },
  featureList: {
    gap: SPACING.md,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  flex1: {
    flex: 1,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  chip: {
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 3,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    borderTopWidth: 1,
    gap: SPACING.sm,
  },
});

