import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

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
import { GOVERNMENT_SERVICES } from '@/data/services';
import { useAppStore } from '@/store/AppContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';

export default function ReadinessScreen() {
  const { serviceId } = useLocalSearchParams<{ serviceId?: string }>();
  const { colors } = useAppTheme();
  const { saveChecklist } = useAppStore();

  const initialService =
    GOVERNMENT_SERVICES.find((s) => s.id === serviceId) ?? GOVERNMENT_SERVICES[0];
  const [selectedId, setSelectedId] = useState(initialService.id);
  const [readyDocs, setReadyDocs] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const service =
    GOVERNMENT_SERVICES.find((s) => s.id === selectedId) ?? GOVERNMENT_SERVICES[0];

  const readinessPercent = useMemo(() => {
    if (service.documents.length === 0) return 0;
    const count = service.documents.filter((d) => readyDocs.includes(d)).length;
    return Math.round((count / service.documents.length) * 100);
  }, [service, readyDocs]);

  const missingDocs = service.documents.filter((d) => !readyDocs.includes(d));

  const toggleDoc = (doc: string) => {
    setSavedNotice(false);
    setReadyDocs((prev) =>
      prev.includes(doc) ? prev.filter((item) => item !== doc) : [...prev, doc],
    );
  };

  const handleSelectService = (id: string) => {
    setSelectedId(id);
    setReadyDocs([]);
    setSavedNotice(false);
  };

  const handleSaveChecklist = () => {
    saveChecklist({
      id: `cl-${service.id}`,
      serviceId: service.id,
      serviceName: service.name,
      items: service.documents.map((doc) => ({ label: doc, ready: readyDocs.includes(doc) })),
      notes: notes.trim(),
      updatedAt: new Date().toISOString(),
    });
    setSavedNotice(true);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader
        title="Document Readiness Finder"
        subtitle="Check your preparation before visiting an office"
        showBack
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <InfoCallout
          tone="warning"
          title="Preparation Score Only"
          message="This readiness percentage measures your document preparation ONLY. It does NOT guarantee government eligibility or approval."
        />

        <SectionHeader title="1. Choose Service" />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hList}>
          {GOVERNMENT_SERVICES.map((s) => {
            const active = s.id === selectedId;
            return (
              <Pressable
                key={s.id}
                onPress={() => handleSelectService(s.id)}
                style={[
                  styles.chip,
                  {
                    backgroundColor: active ? colors.primary : colors.surfaceElevated,
                    borderColor: active ? colors.primary : colors.border,
                  },
                ]}
              >
                <AppText
                  variant="micro"
                  style={{ color: active ? colors.textInverse : colors.textPrimary }}
                >
                  {s.name}
                </AppText>
              </Pressable>
            );
          })}
        </ScrollView>

        {/* Readiness Progress Card */}
        <AppCard variant="tinted">
          <View style={styles.rowBetween}>
            <AppText variant="heading" tone="brand">
              Readiness: {readinessPercent}%
            </AppText>
            <StatusBadge
              label={readinessPercent === 100 ? 'Prepared' : 'In Progress'}
              tone={readinessPercent === 100 ? 'success' : 'warning'}
            />
          </View>
          <View style={[styles.track, { backgroundColor: colors.surfaceElevated }]}>
            <View
              style={[
                styles.fill,
                {
                  width: `${readinessPercent}%`,
                  backgroundColor: readinessPercent === 100 ? colors.success : colors.primary,
                },
              ]}
            />
          </View>
          <AppText variant="caption" tone="primary">
            Responsible office: {service.responsibleAuthority}
          </AppText>
        </AppCard>

        {/* Interactive Document Checklist */}
        <SectionHeader title="2. Tick What You Already Have" />
        <View style={styles.stack}>
          {service.documents.map((doc) => {
            const ready = readyDocs.includes(doc);
            return (
              <Pressable
                key={doc}
                onPress={() => toggleDoc(doc)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: ready }}
                style={[
                  styles.checkRow,
                  {
                    backgroundColor: ready ? colors.successSoft : colors.surfaceElevated,
                    borderColor: ready ? colors.success : colors.border,
                  },
                ]}
              >
                <Ionicons
                  name={ready ? 'checkbox' : 'square-outline'}
                  size={22}
                  color={ready ? colors.success : colors.textMuted}
                />
                <View style={styles.flex1}>
                  <AppText variant="bodyStrong">{doc}</AppText>
                  <AppText variant="micro" tone={ready ? 'success' : 'warning'}>
                    {ready ? 'Ready' : 'Missing / Not prepared'}
                  </AppText>
                </View>
              </Pressable>
            );
          })}
        </View>

        {missingDocs.length > 0 ? (
          <InfoCallout
            tone="info"
            title={`Missing Items (${missingDocs.length})`}
            message={`Prepare before applying: ${missingDocs.join(', ')}.`}
          />
        ) : null}

        <AppCard>
          <AppInput
            label="Personal Preparation Notes"
            placeholder="e.g., Need photocopy, collect from school office on Monday..."
            multiline
            value={notes}
            onChangeText={setNotes}
          />
          <View style={styles.btnRow}>
            <AppButton
              label="Save Checklist Offline"
              icon="save-outline"
              onPress={handleSaveChecklist}
            />
            <AppButton
              label="Official Portal"
              variant="outline"
              icon="open-outline"
              onPress={() => void Linking.openURL(service.officialApplicationUrl)}
            />
          </View>
          {savedNotice ? (
            <InfoCallout
              tone="success"
              message="Checklist saved! View it anytime in My Activity."
            />
          ) : null}
        </AppCard>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxxl },
  hList: { gap: SPACING.xs + 2, paddingRight: SPACING.md },
  chip: {
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
  },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
  track: { height: 10, borderRadius: 5, overflow: 'hidden' },
  fill: { height: 10, borderRadius: 5 },
  stack: { gap: SPACING.sm },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    padding: SPACING.md,
  },
  flex1: { flex: 1 },
  btnRow: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
});

