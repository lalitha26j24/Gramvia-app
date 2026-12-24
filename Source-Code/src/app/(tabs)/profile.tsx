import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
  AppText,
  InfoCallout,
  SectionHeader,
  StatusBadge,
} from '@/components';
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

export default function ProfileScreen() {
  const { colors, themeMode, setThemeMode, textSize, setTextSize } = useAppTheme();
  const { t, language, setLanguage, bhashiniStatus } = useI18n();
  const { profile, updateProfile } = useAppStore();

  const [nameInput, setNameInput] = useState(profile.displayName);
  const [familyLabel, setFamilyLabel] = useState(profile.activeFamilyMemberLabel);
  const [showAllDistricts, setShowAllDistricts] = useState(false);

  const displayedDistricts = showAllDistricts
    ? TAMIL_NADU_DISTRICTS
    : TAMIL_NADU_DISTRICTS.slice(0, 12);

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader
        title="Profile & Settings"
        subtitle={profile.isGuest ? 'Guest Mode (No login required)' : 'Local Citizen Profile'}
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <AppCard variant="tinted">
          <View style={styles.rowBetween}>
            <StatusBadge
              label={profile.isGuest ? 'Guest Access' : 'Optional Local Profile'}
              tone="primary"
              icon="person-circle-outline"
            />
            <AppText variant="micro" tone="muted">
              {profile.district}
            </AppText>
          </View>
          <AppText variant="heading" tone="brand">
            {profile.displayName}
          </AppText>
          <AppText variant="caption" tone="primary">
            {profile.localBody} • {profile.state}
          </AppText>
        </AppCard>

        {/* Optional Local Account / Name */}
        <AppCard>
          <SectionHeader title="Citizen Profile (Optional)" />
          <AppInput
            label="Display Name"
            value={nameInput}
            onChangeText={setNameInput}
            helperText="Stored only on this device. No Aadhaar, OTP, or bank information required."
          />
          <View style={styles.btnRow}>
            <AppButton
              label={profile.isGuest ? 'Save Local Profile' : 'Update Name'}
              size="sm"
              onPress={() =>
                updateProfile({
                  displayName: nameInput.trim() || 'Citizen User',
                  isGuest: false,
                  registeredAt: profile.registeredAt ?? new Date().toISOString(),
                })
              }
            />
            {!profile.isGuest ? (
              <AppButton
                label="Switch to Guest"
                size="sm"
                variant="outline"
                onPress={() => {
                  setNameInput('Citizen Guest');
                  updateProfile({ isGuest: true, displayName: 'Citizen Guest' });
                }}
              />
            ) : null}
          </View>
        </AppCard>

        {/* Family Assistance Mode */}
        <AppCard>
          <View style={styles.rowBetween}>
            <View style={styles.flex1}>
              <AppText variant="subheading">Family Assistance Mode</AppText>
              <AppText variant="caption" tone="secondary">
                Keep track while helping parents, elders, or relatives with checklists.
              </AppText>
            </View>
            <Switch
              value={profile.familyAssistanceMode}
              onValueChange={(val) => updateProfile({ familyAssistanceMode: val })}
              trackColor={{ false: colors.borderStrong, true: colors.primary }}
            />
          </View>
          {profile.familyAssistanceMode ? (
            <AppInput
              label="Helping Whom?"
              placeholder="e.g., Mother, Grandfather, Neighbor"
              value={familyLabel}
              onChangeText={(txt) => {
                setFamilyLabel(txt);
                updateProfile({ activeFamilyMemberLabel: txt || 'Family Member' });
              }}
            />
          ) : null}
        </AppCard>

        {/* Language Settings */}
        <AppCard>
          <SectionHeader title="Language / மொழி / भाषा" />
          <View style={styles.chipRow}>
            {LANGUAGE_OPTIONS.map((opt) => {
              const active = language === opt.code;
              return (
                <Pressable
                  key={opt.code}
                  onPress={() => setLanguage(opt.code)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? colors.primary : colors.surface,
                      borderColor: active ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <AppText
                    variant="caption"
                    weight="700"
                    style={{ color: active ? colors.textInverse : colors.textPrimary }}
                  >
                    {opt.native} ({opt.label})
                  </AppText>
                </Pressable>
              );
            })}
          </View>
          <AppText variant="micro" tone="muted">
            {bhashiniStatus}
          </AppText>
        </AppCard>

        {/* Theme & Text Size */}
        <AppCard>
          <SectionHeader title="Display Theme & Text Size" />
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
                  variant="micro"
                  style={{ color: themeMode === m.key ? colors.textInverse : colors.textPrimary }}
                >
                  {m.label}
                </AppText>
              </Pressable>
            ))}
          </View>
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
                  variant="micro"
                  style={{ color: textSize === s.key ? colors.textInverse : colors.textPrimary }}
                >
                  {s.label}
                </AppText>
              </Pressable>
            ))}
          </View>
        </AppCard>

        {/* Location Selection */}
        <AppCard>
          <SectionHeader title="Location & Local Body" />
          <AppText variant="caption" weight="700">
            State
          </AppText>
          <View style={styles.chipRow}>
            {INDIAN_STATES.map((st) => (
              <Pressable
                key={st}
                onPress={() => updateProfile({ state: st })}
                style={[
                  styles.chip,
                  {
                    backgroundColor: profile.state === st ? colors.primary : colors.surface,
                    borderColor: profile.state === st ? colors.primary : colors.border,
                  },
                ]}
              >
                <AppText
                  variant="micro"
                  style={{ color: profile.state === st ? colors.textInverse : colors.textPrimary }}
                >
                  {st}
                </AppText>
              </Pressable>
            ))}
          </View>

          <AppText variant="caption" weight="700">
            District ({TAMIL_NADU_DISTRICTS.length} Tamil Nadu districts)
          </AppText>
          <View style={styles.chipRow}>
            {displayedDistricts.map((d) => (
              <Pressable
                key={d}
                onPress={() => updateProfile({ district: d })}
                style={[
                  styles.chip,
                  {
                    backgroundColor: profile.district === d ? colors.secondary : colors.surface,
                    borderColor: profile.district === d ? colors.secondary : colors.border,
                  },
                ]}
              >
                <AppText
                  variant="micro"
                  style={{ color: profile.district === d ? colors.textInverse : colors.textPrimary }}
                >
                  {d}
                </AppText>
              </Pressable>
            ))}
          </View>
          <AppButton
            label={showAllDistricts ? 'Show fewer districts' : 'Show all 38 districts'}
            size="sm"
            variant="ghost"
            onPress={() => setShowAllDistricts((v) => !v)}
          />

          <AppText variant="caption" weight="700">
            Local Body Type
          </AppText>
          <View style={styles.chipRow}>
            {LOCAL_BODY_TYPES.map((lb) => (
              <Pressable
                key={lb}
                onPress={() => updateProfile({ localBody: lb })}
                style={[
                  styles.chip,
                  {
                    backgroundColor: profile.localBody === lb ? colors.primary : colors.surface,
                    borderColor: profile.localBody === lb ? colors.primary : colors.border,
                  },
                ]}
              >
                <AppText
                  variant="micro"
                  style={{ color: profile.localBody === lb ? colors.textInverse : colors.textPrimary }}
                >
                  {lb}
                </AppText>
              </Pressable>
            ))}
          </View>
        </AppCard>

        <AppButton
          label="Replay 3-Screen Onboarding"
          variant="outline"
          icon="refresh-outline"
          onPress={() => router.push('/onboarding')}
        />

        <InfoCallout
          tone="brand"
          title="Privacy & Positioning"
          message={`${t.positioningNotice} Gramvia never stores unnecessary Aadhaar, OTP, or banking credentials.`}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.lg, paddingBottom: SPACING.xxxl },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  flex1: { flex: 1 },
  btnRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs + 2 },
  chip: {
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
});

