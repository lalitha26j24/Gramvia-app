import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useState } from 'react';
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
import { analyzeDocumentMetadata } from '@/services/ocrService';
import { useAppStore } from '@/store/AppContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';
import type { DocumentCategory, OrganizedDocument } from '@/types/civic';

const DOC_CATEGORIES: readonly DocumentCategory[] = [
  'Identity proof',
  'Address proof',
  'Income certificate',
  'Community certificate',
  'Educational certificate',
  'Supporting application document',
];

export default function DocumentsScreen() {
  const { colors } = useAppTheme();
  const { documents, addDocument, deleteDocument } = useAppStore();

  const [label, setLabel] = useState('');
  const [notes, setNotes] = useState('');
  const [category, setCategory] = useState<DocumentCategory>('Identity proof');
  const [imageUri, setImageUri] = useState<string | undefined>();
  const [errorText, setErrorText] = useState<string | null>(null);

  const pickImage = async (useCamera: boolean) => {
    try {
      const perm = useCamera
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!perm.granted) {
        setErrorText('Camera/gallery permission denied.');
        return;
      }

      const result = useCamera
        ? await ImagePicker.launchCameraAsync({ allowsEditing: true, quality: 0.7 })
        : await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, quality: 0.7 });

      if (!result.canceled && result.assets[0]?.uri) {
        setImageUri(result.assets[0].uri);
        setErrorText(null);
      }
    } catch {
      setErrorText('Could not capture or import image.');
    }
  };

  const handleSave = () => {
    if (!label.trim()) {
      setErrorText('Enter a document label (e.g., Ration Card Front Copy).');
      return;
    }
    const ocr = analyzeDocumentMetadata(label, notes);
    const chosenCat =
      label.trim().length > 0 && category === 'Identity proof'
        ? ocr.detectedCategory
        : category;

    const doc: OrganizedDocument = {
      id: `doc-${Date.now()}`,
      label: label.trim(),
      category: chosenCat,
      imageUri,
      extractedTextSnippet: ocr.snippet,
      ocrNote: ocr.disclaimer,
      addedAt: new Date().toISOString(),
      matchedServiceIds: [],
    };
    addDocument(doc);
    setLabel('');
    setNotes('');
    setImageUri(undefined);
    setErrorText(null);
  };

  const confirmDelete = (id: string) => {
    Alert.alert('Delete Document', 'Remove this locally organized document?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteDocument(id) },
    ]);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader
        title="Document Organizer"
        subtitle="Local capture, categorization & checklist helper"
        showBack
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <InfoCallout
          tone="warning"
          title="Privacy & Authenticity Notice"
          message="Do NOT store unnecessary Aadhaar numbers, OTPs, or banking passwords. OCR/categorization NEVER verifies document authenticity. DigiLocker requires authorized APIs and user consent."
        />

        {errorText ? <InfoCallout tone="error" message={errorText} /> : null}

        <AppCard>
          <SectionHeader title="Add Document (Local Only)" />
          <AppInput
            label="Document Label"
            placeholder="e.g., Family Income Certificate 2026"
            value={label}
            onChangeText={setLabel}
          />
          <AppInput
            label="Extracted / Manual Text Notes"
            placeholder="Optional notes (avoid sensitive numbers)"
            multiline
            value={notes}
            onChangeText={setNotes}
          />

          <View style={styles.chipRow}>
            {DOC_CATEGORIES.map((cat) => (
              <Pressable
                key={cat}
                onPress={() => setCategory(cat)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: category === cat ? colors.primary : colors.surface,
                    borderColor: category === cat ? colors.primary : colors.border,
                  },
                ]}
              >
                <AppText
                  variant="micro"
                  style={{ color: category === cat ? colors.textInverse : colors.textPrimary }}
                >
                  {cat}
                </AppText>
              </Pressable>
            ))}
          </View>

          <View style={styles.rowBtns}>
            <AppButton
              label="Scan (Camera)"
              size="sm"
              variant="outline"
              icon="camera-outline"
              onPress={() => void pickImage(true)}
            />
            <AppButton
              label="Import Gallery"
              size="sm"
              variant="outline"
              icon="image-outline"
              onPress={() => void pickImage(false)}
            />
          </View>

          {imageUri ? <Image source={{ uri: imageUri }} style={styles.preview} /> : null}

          <AppButton label="Save Locally" icon="folder-outline" fullWidth onPress={handleSave} />
        </AppCard>

        <SectionHeader title={`Saved Documents (${documents.length})`} />
        {documents.length === 0 ? (
          <EmptyState
            icon="scan-outline"
            title="No documents organized yet"
            description="Keep categorized copies of certificates handy locally while preparing applications."
          />
        ) : (
          documents.map((doc) => (
            <AppCard key={doc.id}>
              <View style={styles.rowBetween}>
                <StatusBadge label={doc.category} tone="secondary" />
                <Pressable onPress={() => confirmDelete(doc.id)} hitSlop={8}>
                  <Ionicons name="trash-outline" size={18} color={colors.error} />
                </Pressable>
              </View>
              <AppText variant="subheading">{doc.label}</AppText>
              {doc.imageUri ? <Image source={{ uri: doc.imageUri }} style={styles.thumb} /> : null}
              <AppText variant="caption" tone="secondary">
                {doc.extractedTextSnippet}
              </AppText>
              <AppText variant="micro" tone="muted">
                Saved locally • {new Date(doc.addedAt).toLocaleDateString('en-IN')}
              </AppText>
            </AppCard>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxxl },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs + 2 },
  chip: {
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: 6,
  },
  rowBtns: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  preview: { width: '100%', height: 150, borderRadius: RADIUS.sm },
  thumb: { width: '100%', height: 120, borderRadius: RADIUS.sm },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
});

