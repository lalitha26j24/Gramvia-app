import * as Clipboard from 'expo-clipboard';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
  AppText,
  InfoCallout,
  SectionHeader,
} from '@/components';
import { exportTextAsPdfAndShare, generateLetterText } from '@/services/letterGenerator';
import { useAppStore } from '@/store/AppContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';
import type { LetterKind } from '@/types/civic';

const LETTER_KINDS: readonly { key: LetterKind; label: string }[] = [
  { key: 'application', label: 'Application' },
  { key: 'complaint', label: 'Complaint' },
  { key: 'follow_up', label: 'Follow-up' },
];

export default function LettersScreen() {
  const { colors } = useAppTheme();
  const { profile, saveLetter } = useAppStore();

  const [kind, setKind] = useState<LetterKind>('complaint');
  const [applicantName, setApplicantName] = useState(
    profile.isGuest ? '' : profile.displayName,
  );
  const [villageOrWard, setVillageOrWard] = useState(`${profile.district}, ${profile.localBody}`);
  const [recipientOffice, setRecipientOffice] = useState('The Village Panchayat Secretary');
  const [subject, setSubject] = useState('');
  const [details, setDetails] = useState('');
  const [referenceNote, setReferenceNote] = useState('');
  const [generatedBody, setGeneratedBody] = useState('');
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleGenerate = () => {
    const out = generateLetterText({
      kind,
      applicantName,
      villageOrWard,
      recipientOffice,
      subject,
      details,
      referenceNote,
    });
    setSubject(out.subject);
    setGeneratedBody(out.body);
    setStatusMsg('Draft generated below. You can edit it directly before saving or exporting.');
  };

  const handleSave = () => {
    if (!generatedBody.trim()) return;
    saveLetter({
      id: `letter-${Date.now()}`,
      kind,
      title: subject || `${kind} draft`,
      recipientOffice,
      applicantName: applicantName || 'Applicant',
      villageOrWard,
      subject: subject || `${kind} draft`,
      body: generatedBody,
      updatedAt: new Date().toISOString(),
    });
    setStatusMsg('Saved to My Activity. Remember: this draft is NOT officially submitted.');
  };

  const handleCopy = async () => {
    if (!generatedBody.trim()) return;
    await Clipboard.setStringAsync(generatedBody);
    setStatusMsg('Letter copied to clipboard.');
  };

  const handlePdf = async () => {
    if (!generatedBody.trim()) return;
    const ok = await exportTextAsPdfAndShare(subject || 'Gramvia Draft Letter', generatedBody);
    setStatusMsg(
      ok
        ? 'Printable PDF prepared for sharing.'
        : 'PDF export is unavailable in this environment. Use Copy Text instead.',
    );
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader
        title="Letter Generator"
        subtitle="Editable applications, complaints & follow-ups"
        showBack
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <InfoCallout
          tone="warning"
          title="Draft Only — Not Official Submission"
          message="Generated letters are preparation drafts. Print or submit them officially at the concerned office or portal and keep your dated receipt."
        />

        <AppCard>
          <SectionHeader title="Letter Type" />
          <View style={styles.row}>
            {LETTER_KINDS.map((lk) => {
              const active = kind === lk.key;
              return (
                <Pressable
                  key={lk.key}
                  onPress={() => setKind(lk.key)}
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
                    {lk.label}
                  </AppText>
                </Pressable>
              );
            })}
          </View>

          <AppInput
            label="Your Name"
            placeholder="Full name"
            value={applicantName}
            onChangeText={setApplicantName}
          />
          <AppInput
            label="Village / Ward / District"
            value={villageOrWard}
            onChangeText={setVillageOrWard}
          />
          <AppInput
            label="Recipient Office"
            placeholder="e.g., Block Development Officer"
            value={recipientOffice}
            onChangeText={setRecipientOffice}
          />
          <AppInput
            label="Subject"
            placeholder="e.g., Streetlight repair near bus stand"
            value={subject}
            onChangeText={setSubject}
          />
          {kind === 'follow_up' ? (
            <AppInput
              label="Official Earlier Reference No. (optional)"
              placeholder="Do NOT enter a Gramvia draft ID"
              value={referenceNote}
              onChangeText={setReferenceNote}
            />
          ) : null}
          <AppInput
            label="Main Details"
            placeholder="Explain exact location, date, and request clearly..."
            multiline
            value={details}
            onChangeText={setDetails}
          />
          <AppButton label="Generate Editable Draft" icon="create-outline" fullWidth onPress={handleGenerate} />
        </AppCard>

        {statusMsg ? <InfoCallout tone="info" message={statusMsg} /> : null}

        {generatedBody ? (
          <AppCard>
            <SectionHeader title="Editable Draft Preview" />
            <AppInput
              multiline
              value={generatedBody}
              onChangeText={setGeneratedBody}
              style={styles.previewInput}
            />
            <View style={styles.row}>
              <AppButton label="Save Draft" size="sm" icon="save-outline" onPress={handleSave} />
              <AppButton
                label="Copy Text"
                size="sm"
                variant="outline"
                icon="copy-outline"
                onPress={() => void handleCopy()}
              />
              <AppButton
                label="Export PDF"
                size="sm"
                variant="secondary"
                icon="document-outline"
                onPress={() => void handlePdf()}
              />
            </View>
          </AppCard>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxxl },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  chip: {
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
  },
  previewInput: { minHeight: 220 },
});

