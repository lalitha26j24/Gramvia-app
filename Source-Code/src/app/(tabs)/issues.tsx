import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as Linking from 'expo-linking';
import * as Location from 'expo-location';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Alert, Image, Pressable, ScrollView, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
  AppText,
  EmptyState,
  InfoCallout,
  SectionHeader,
  StatusBadge,
} from '@/components';
import { useAppStore } from '@/store/AppContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';
import type { IssueCategory, IssueSyncStatus, VillageIssueReport } from '@/types/civic';

const ISSUE_CATEGORIES: readonly IssueCategory[] = [
  'Drinking water',
  'Roads',
  'Streetlights',
  'Drainage',
  'Garbage',
  'Public sanitation',
  'Public buildings',
  'Other local infrastructure',
];

function getStatusDisplay(status: IssueSyncStatus): {
  label: string;
  tone: 'neutral' | 'info' | 'success';
} {
  if (status === 'submitted_to_government') {
    return { label: 'Officially Submitted', tone: 'success' };
  }
  if (status === 'sent_to_gramvia_backend') {
    return { label: 'Sent to Gramvia Backend', tone: 'info' };
  }
  return { label: 'Locally Saved Draft', tone: 'neutral' };
}

export default function IssuesScreen() {
  const { colors } = useAppTheme();
  const { issues, addIssueReport, deleteIssueReport, profile } = useAppStore();

  const [category, setCategory] = useState<IssueCategory>('Streetlights');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [locationLabel, setLocationLabel] = useState(`${profile.district} — Ward `);
  const [imageUri, setImageUri] = useState<string | undefined>();
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | undefined>();
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);

  const possibleDuplicate = useMemo(() => {
    const clean = title.trim().toLowerCase();
    if (clean.length < 4) return null;
    return (
      issues.find(
        (item) =>
          item.category === category &&
          (item.title.toLowerCase().includes(clean) || clean.includes(item.title.toLowerCase())),
      ) ?? null
    );
  }, [issues, title, category]);

  const handlePickPhoto = async (useCamera: boolean) => {
    try {
      const perm = useCamera
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!perm.granted) {
        setErrorText('Permission denied. You can still save the report without a photo.');
        return;
      }

      const result = useCamera
        ? await ImagePicker.launchCameraAsync({ quality: 0.7 })
        : await ImagePicker.launchImageLibraryAsync({ quality: 0.7 });

      if (!result.canceled && result.assets[0]?.uri) {
        setImageUri(result.assets[0].uri);
        setErrorText(null);
      }
    } catch {
      setErrorText('Could not access camera/gallery on this device.');
    }
  };

  const handleCaptureLocation = async () => {
    try {
      const perm = await Location.requestForegroundPermissionsAsync();
      if (!perm.granted) {
        setErrorText('Location permission denied. Enter the street/ward landmark manually.');
        return;
      }
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const lat = Number(pos.coords.latitude.toFixed(5));
      const lon = Number(pos.coords.longitude.toFixed(5));
      setCoords({ latitude: lat, longitude: lon });
      setLocationLabel((prev) => `${prev.trim()} (${lat}, ${lon})`);
      setErrorText(null);
    } catch {
      setErrorText('Unable to fetch GPS location. Please type the exact landmark instead.');
    }
  };

  const handleSaveDraft = () => {
    if (!title.trim() || !description.trim()) {
      setErrorText('Please enter both a short issue title and description.');
      return;
    }

    const now = new Date();
    const localRef = `GV-DRAFT-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}-${String(Math.floor(100 + Math.random() * 900))}`;

    const report: VillageIssueReport = {
      id: `issue-${Date.now()}`,
      localReferenceId: localRef,
      title: title.trim(),
      description: description.trim(),
      category,
      locationLabel: locationLabel.trim() || profile.district,
      coordinates: coords,
      imageUri,
      createdAt: now.toISOString(),
      status: 'local_draft',
    };

    addIssueReport(report);
    setTitle('');
    setDescription('');
    setImageUri(undefined);
    setCoords(undefined);
    setErrorText(null);
    setFeedback(
      `Saved locally as ${localRef}. NOTE: This is a Gramvia local draft ID, NOT an official government grievance ID.`,
    );
  };

  const confirmDelete = (id: string) => {
    Alert.alert('Delete Local Draft', 'Remove this locally saved report draft?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteIssueReport(id) },
    ]);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader
        title="Village Issue Reporting"
        subtitle="Prepare clear offline drafts & follow-up letters"
        rightSlot={
          <AppButton
            label="CM Helpline"
            size="sm"
            variant="secondary"
            icon="open-outline"
            onPress={() => void Linking.openURL('https://cmhelpline.tnega.org/')}
          />
        }
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <InfoCallout
          tone="warning"
          title="Honest Submission Status"
          message="Gramvia local reference IDs (GV-DRAFT-...) are NOT official government grievance IDs. Submit officially at your Village Panchayat Office or https://cmhelpline.tnega.org/."
        />

        {feedback ? <InfoCallout tone="success" title="Draft Saved Offline" message={feedback} /> : null}
        {errorText ? <InfoCallout tone="error" message={errorText} /> : null}

        <AppCard>
          <SectionHeader title="New Issue Draft" />

          <AppText variant="caption" weight="700" tone="primary">
            Category
          </AppText>
          <View style={styles.chipRow}>
            {ISSUE_CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <Pressable
                  key={cat}
                  onPress={() => setCategory(cat)}
                  style={[
                    styles.chip,
                    {
                      backgroundColor: active ? colors.primary : colors.surface,
                      borderColor: active ? colors.primary : colors.border,
                    },
                  ]}
                >
                  <AppText
                    variant="micro"
                    style={{ color: active ? colors.textInverse : colors.textPrimary }}
                  >
                    {cat}
                  </AppText>
                </Pressable>
              );
            })}
          </View>

          <AppInput
            label="Issue Title"
            placeholder="e.g., Broken drinking water pipe near bus stop"
            value={title}
            onChangeText={setTitle}
          />

          {possibleDuplicate ? (
            <InfoCallout
              tone="warning"
              title="Possible Duplicate Detected"
              message={`You already saved a similar ${category} draft: "${possibleDuplicate.title}" (${possibleDuplicate.localReferenceId}).`}
            />
          ) : null}

          <AppInput
            label="Description"
            placeholder="Describe how long the problem exists and who is affected..."
            multiline
            value={description}
            onChangeText={setDescription}
          />

          <AppInput
            label="Location / Landmark"
            placeholder="Street name, ward number, nearest landmark"
            value={locationLabel}
            onChangeText={setLocationLabel}
          />

          <View style={styles.rowBtns}>
            <AppButton
              label="GPS Location"
              size="sm"
              variant="outline"
              icon="location-outline"
              onPress={() => void handleCaptureLocation()}
            />
            <AppButton
              label="Camera"
              size="sm"
              variant="outline"
              icon="camera-outline"
              onPress={() => void handlePickPhoto(true)}
            />
            <AppButton
              label="Gallery"
              size="sm"
              variant="outline"
              icon="image-outline"
              onPress={() => void handlePickPhoto(false)}
            />
          </View>

          {imageUri ? (
            <View style={styles.previewWrap}>
              <Image source={{ uri: imageUri }} style={styles.preview} />
              <AppButton
                label="Remove Photo"
                size="sm"
                variant="ghost"
                onPress={() => setImageUri(undefined)}
              />
            </View>
          ) : null}

          <AppButton
            label="Save Offline Report Draft"
            icon="save-outline"
            fullWidth
            onPress={handleSaveDraft}
          />
        </AppCard>

        <SectionHeader
          title={`Saved Reports (${issues.length})`}
          actionLabel="Follow-up Letter"
          onActionPress={() => router.push('/letters')}
        />

        {issues.length === 0 ? (
          <EmptyState
            icon="megaphone-outline"
            title="No issue drafts saved"
            description="Draft water, streetlight, road, drainage, or garbage complaints here before submitting officially."
          />
        ) : (
          <View style={styles.stack}>
            {issues.map((item) => {
              const st = getStatusDisplay(item.status);
              return (
                <AppCard key={item.id}>
                  <View style={styles.rowBetween}>
                    <StatusBadge label={st.label} tone={st.tone} />
                    <AppText variant="micro" tone="muted">
                      {item.localReferenceId}
                    </AppText>
                  </View>
                  <AppText variant="subheading">{item.title}</AppText>
                  <AppText variant="caption" tone="secondary">
                    {item.category} • {item.locationLabel}
                  </AppText>
                  <AppText variant="caption" tone="primary">
                    {item.description}
                  </AppText>
                  <AppText variant="micro" tone="muted">
                    Created: {new Date(item.createdAt).toLocaleString('en-IN')}
                  </AppText>
                  <View style={styles.rowBtns}>
                    <AppButton
                      label="Draft Letter"
                      size="sm"
                      variant="secondary"
                      icon="document-text-outline"
                      onPress={() => router.push('/letters')}
                    />
                    <AppButton
                      label="Open CM Helpline"
                      size="sm"
                      variant="outline"
                      icon="open-outline"
                      onPress={() => void Linking.openURL('https://cmhelpline.tnega.org/')}
                    />
                    <Pressable onPress={() => confirmDelete(item.id)} hitSlop={8} style={styles.trash}>
                      <Ionicons name="trash-outline" size={18} color={colors.error} />
                    </Pressable>
                  </View>
                </AppCard>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.lg, paddingBottom: SPACING.xxxl },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs + 2 },
  chip: {
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
  rowBtns: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, alignItems: 'center' },
  previewWrap: { gap: SPACING.xs, alignItems: 'flex-start' },
  preview: { width: '100%', height: 160, borderRadius: RADIUS.sm },
  stack: { gap: SPACING.md },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    flexWrap: 'wrap',
  },
  trash: { padding: 6 },
});

