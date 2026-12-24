import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import {
  AppCard,
  AppHeader,
  AppInput,
  AppText,
  EmptyState,
  InfoCallout,
  SectionHeader,
  StatusBadge,
} from '@/components';
import {
  SEARCH_SUGGESTIONS,
  searchGramvia,
  type SearchResultType,
} from '@/services/searchEngine';
import { useAppStore } from '@/store/AppContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';

const FILTER_TYPES: readonly { key: SearchResultType | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'service', label: 'Services' },
  { key: 'guide', label: 'Guides' },
  { key: 'scheme', label: 'Schemes' },
  { key: 'document', label: 'Documents' },
  { key: 'office', label: 'Offices' },
  { key: 'glossary', label: 'Glossary' },
  { key: 'faq', label: 'FAQs' },
  { key: 'example', label: 'Examples' },
];

export default function SearchScreen() {
  const { colors } = useAppTheme();
  const { recentSearches, recordSearch } = useAppStore();
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<SearchResultType | 'all'>('all');
  const [voiceNote, setVoiceNote] = useState<string | null>(null);

  const results = useMemo(() => searchGramvia(query, filterType), [query, filterType]);

  const applyQuery = (q: string) => {
    setQuery(q);
    recordSearch(q);
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader
        title="Unified Search"
        subtitle="Synonyms, typo tolerance, English / Tamil / Hindi"
        showBack
      />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.searchRow}>
          <View style={styles.flex1}>
            <AppInput
              placeholder='Try "Baby certificate", "Broken pipe", "Old people pension"...'
              leftIcon="search-outline"
              value={query}
              onChangeText={setQuery}
              onSubmitEditing={() => recordSearch(query)}
              returnKeyType="search"
              autoFocus
            />
          </View>
          <Pressable
            onPress={() =>
              setVoiceNote(
                'Speech-to-text requires device microphone integration (or authorized BHASHINI API). Please type your keywords above or use your keyboard microphone button.',
              )
            }
            accessibilityRole="button"
            accessibilityLabel="Voice search help"
            style={[styles.micBtn, { backgroundColor: colors.secondary }]}
          >
            <Ionicons name="mic-outline" size={20} color={colors.textInverse} />
          </Pressable>
        </View>

        {voiceNote ? <InfoCallout tone="info" title="Voice Input Note" message={voiceNote} /> : null}

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {FILTER_TYPES.map((f) => {
            const active = filterType === f.key;
            return (
              <Pressable
                key={f.key}
                onPress={() => setFilterType(f.key)}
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
                  {f.label}
                </AppText>
              </Pressable>
            );
          })}
        </ScrollView>

        {!query.trim() ? (
          <>
            <SectionHeader title="Try Smart Suggestions" />
            <View style={styles.wrapChips}>
              {SEARCH_SUGGESTIONS.map((s) => (
                <Pressable
                  key={s}
                  onPress={() => applyQuery(s)}
                  style={[styles.chip, { backgroundColor: colors.primarySoft, borderColor: colors.primary }]}
                >
                  <AppText variant="caption" tone="brand" weight="600">
                    {s}
                  </AppText>
                </Pressable>
              ))}
            </View>

            {recentSearches.length > 0 ? (
              <>
                <SectionHeader title="Recent Searches" />
                <View style={styles.wrapChips}>
                  {recentSearches.map((s) => (
                    <Pressable
                      key={s}
                      onPress={() => applyQuery(s)}
                      style={[styles.chip, { backgroundColor: colors.surface, borderColor: colors.border }]}
                    >
                      <AppText variant="caption" tone="secondary">
                        {s}
                      </AppText>
                    </Pressable>
                  ))}
                </View>
              </>
            ) : null}
          </>
        ) : results.length === 0 ? (
          <EmptyState
            icon="search-outline"
            title="No matches found"
            description="Try a simpler phrase such as birth, water, pension, tax, or job card."
            actionLabel="Clear Search"
            onActionPress={() => setQuery('')}
          />
        ) : (
          <View style={styles.stack}>
            <SectionHeader title={`Results (${results.length})`} />
            {results.map((r) => (
              <AppCard
                key={r.id}
                onPress={() => {
                  recordSearch(query);
                  router.push(r.route as never);
                }}
              >
                <View style={styles.rowBetween}>
                  <StatusBadge label={r.categoryLabel} tone="secondary" />
                  <AppText variant="micro" tone="muted">
                    {r.type.toUpperCase()}
                  </AppText>
                </View>
                <AppText variant="subheading">{r.title}</AppText>
                <AppText variant="caption" tone="secondary" numberOfLines={2}>
                  {r.subtitle}
                </AppText>
              </AppCard>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxxl },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  flex1: { flex: 1 },
  micBtn: {
    width: 48,
    height: 48,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chips: { gap: SPACING.xs + 2, paddingRight: SPACING.md },
  wrapChips: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm },
  chip: {
    borderRadius: RADIUS.pill,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs + 2,
  },
  stack: { gap: SPACING.sm },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
  },
});

