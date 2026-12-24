import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import {
  AppButton,
  AppCard,
  AppHeader,
  AppText,
  InfoCallout,
  ReadAloudBar,
  SectionHeader,
  SourceMetaCard,
  StatusBadge,
} from '@/components';
import { DIGITAL_SEVA_PLATFORMS, LEARNING_MODULES } from '@/data/academy';
import { computeTopicMastery, getQuizQuestionsForTopic } from '@/services/academyEngine';
import { useAppStore } from '@/store/AppContext';
import { useAppTheme } from '@/theme/ThemeContext';
import { RADIUS, SPACING } from '@/theme/tokens';
import type { LearningTopicId, QuizQuestion } from '@/types/civic';

type AcademyTab = 'modules' | 'quiz' | 'digital_seva';

const TABS: readonly { key: AcademyTab; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'modules', label: 'Learn', icon: 'school-outline' },
  { key: 'quiz', label: 'Quiz', icon: 'help-circle-outline' },
  { key: 'digital_seva', label: 'Digital Seva', icon: 'phone-portrait-outline' },
];

export default function AcademyScreen() {
  const { colors } = useAppTheme();
  const {
    completedModuleIds,
    toggleModuleComplete,
    quizAttempts,
    recordQuizAttempt,
  } = useAppStore();

  const [tab, setTab] = useState<AcademyTab>('modules');
  const [expandedModuleId, setExpandedModuleId] = useState<LearningTopicId | null>(
    LEARNING_MODULES[0].id,
  );

  // Quiz Engine state
  const [quizTopic, setQuizTopic] = useState<LearningTopicId | 'mixed'>('mixed');
  const [quizActive, setQuizActive] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const questions: QuizQuestion[] = useMemo(
    () => getQuizQuestionsForTopic(quizTopic),
    [quizTopic],
  );
  const currentQuestion = questions[questionIndex];

  const startQuiz = (topic: LearningTopicId | 'mixed') => {
    setQuizTopic(topic);
    setQuestionIndex(0);
    setSelectedOption(null);
    setScore(0);
    setQuizFinished(false);
    setQuizActive(true);
    setTab('quiz');
  };

  const handleSelectOption = (optionIdx: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (questionIndex + 1 < questions.length) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      const total = questions.length;
      const percent = total > 0 ? Math.round((score / total) * 100) : 0;
      const mod = LEARNING_MODULES.find((m) => m.id === quizTopic);
      recordQuizAttempt({
        id: `qa-${Date.now()}`,
        topicId: quizTopic,
        topicLabel: quizTopic === 'mixed' ? 'Mixed Civic Quiz' : mod?.title ?? quizTopic,
        score,
        total,
        percent,
        completedAt: new Date().toISOString(),
      });
      setQuizFinished(true);
    }
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <AppHeader
        title="Civic Learning & Academy"
        subtitle={`${completedModuleIds.length}/${LEARNING_MODULES.length} modules completed`}
        showBack
      />

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Tab Switcher */}
        <View style={styles.tabRow}>
          {TABS.map((item) => {
            const active = tab === item.key;
            return (
              <Pressable
                key={item.key}
                onPress={() => setTab(item.key)}
                style={[
                  styles.tabBtn,
                  {
                    backgroundColor: active ? colors.primary : colors.surfaceElevated,
                    borderColor: active ? colors.primary : colors.border,
                  },
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={16}
                  color={active ? colors.textInverse : colors.textPrimary}
                />
                <AppText
                  variant="micro"
                  style={{ color: active ? colors.textInverse : colors.textPrimary }}
                >
                  {item.label}
                </AppText>
              </Pressable>
            );
          })}
        </View>

        {/* TAB 1: LEARNING MODULES */}
        {tab === 'modules' ? (
          <>
            <AppCard variant="tinted">
              <SectionHeader
                title="Citizen Knowledge Journey"
                subtitle="Short plain-language lessons covering rights, Panchayats, schemes, and online safety."
              />
              <AppButton
                label="Take Mixed Quiz (All Topics)"
                size="sm"
                icon="play-outline"
                onPress={() => startQuiz('mixed')}
              />
            </AppCard>

            {LEARNING_MODULES.map((mod) => {
              const completed = completedModuleIds.includes(mod.id);
              const mastery = computeTopicMastery(quizAttempts, mod.id);
              const expanded = expandedModuleId === mod.id;

              return (
                <AppCard key={mod.id}>
                  <Pressable
                    onPress={() => setExpandedModuleId(expanded ? null : mod.id)}
                    style={styles.moduleHeader}
                  >
                    <View style={styles.flex1}>
                      <View style={styles.rowWrap}>
                        <StatusBadge
                          label={completed ? 'Completed' : `${mod.readTimeMinutes} min read`}
                          tone={completed ? 'success' : 'neutral'}
                        />
                        <StatusBadge
                          label={
                            mastery.bestPercent !== null
                              ? `${mastery.tier} (${mastery.bestPercent}%)`
                              : mastery.tier
                          }
                          tone={mastery.bestPercent !== null && mastery.bestPercent >= 70 ? 'primary' : 'info'}
                        />
                      </View>
                      <AppText variant="heading">{mod.title}</AppText>
                      <AppText variant="caption" tone="secondary">
                        {mod.summary}
                      </AppText>
                    </View>
                    <Ionicons
                      name={expanded ? 'chevron-up' : 'chevron-down'}
                      size={20}
                      color={colors.textMuted}
                    />
                  </Pressable>

                  {expanded ? (
                    <View style={styles.moduleBody}>
                      <ReadAloudBar
                        text={`${mod.title}. ${mod.lessons.join(' ')} Key takeaway: ${mod.keyTakeaway}`}
                        label="Listen to lesson"
                      />
                      {mod.lessons.map((lesson, idx) => (
                        <AppText key={lesson} variant="body" tone="secondary">
                          {idx + 1}. {lesson}
                        </AppText>
                      ))}
                      <InfoCallout tone="brand" title="Key Takeaway" message={mod.keyTakeaway} />
                      <View style={styles.rowWrap}>
                        <AppButton
                          label={completed ? 'Mark Incomplete' : 'Mark Complete'}
                          size="sm"
                          variant={completed ? 'outline' : 'primary'}
                          icon={completed ? 'close-circle-outline' : 'checkmark-circle-outline'}
                          onPress={() => toggleModuleComplete(mod.id)}
                        />
                        <AppButton
                          label="Topic Quiz"
                          size="sm"
                          variant="secondary"
                          icon="help-circle-outline"
                          onPress={() => startQuiz(mod.id)}
                        />
                        {mod.officialPortalUrl ? (
                          <AppButton
                            label="Official Portal"
                            size="sm"
                            variant="outline"
                            icon="open-outline"
                            onPress={() => void Linking.openURL(mod.officialPortalUrl!)}
                          />
                        ) : null}
                      </View>
                    </View>
                  ) : null}
                </AppCard>
              );
            })}
          </>
        ) : null}

        {/* TAB 2: QUIZ ENGINE */}
        {tab === 'quiz' ? (
          <>
            {!quizActive ? (
              <>
                <AppCard variant="tinted">
                  <SectionHeader
                    title="Civic Quiz Engine"
                    subtitle="Multiple-choice, True/False, and real-life scenario questions with instant explanations."
                  />
                  <AppButton
                    label={`Start Mixed Quiz (${getQuizQuestionsForTopic('mixed').length} Questions)`}
                    icon="play-outline"
                    fullWidth
                    onPress={() => startQuiz('mixed')}
                  />
                </AppCard>

                <SectionHeader title="Topic Quizzes & Mastery" />
                {LEARNING_MODULES.map((mod) => {
                  const mastery = computeTopicMastery(quizAttempts, mod.id);
                  const count = getQuizQuestionsForTopic(mod.id).length;
                  return (
                    <AppCard key={mod.id}>
                      <View style={styles.rowBetween}>
                        <AppText variant="subheading" style={styles.flex1}>
                          {mod.title}
                        </AppText>
                        <StatusBadge label={mastery.tier} tone="secondary" />
                      </View>
                      <AppText variant="micro" tone="muted">
                        {count} question(s) • Attempts: {mastery.attemptsCount}
                        {mastery.bestPercent !== null ? ` • Best: ${mastery.bestPercent}%` : ''}
                      </AppText>
                      <AppButton
                        label="Start Topic Quiz"
                        size="sm"
                        variant="outline"
                        onPress={() => startQuiz(mod.id)}
                      />
                    </AppCard>
                  );
                })}

                <SectionHeader title={`Score History (${quizAttempts.length})`} />
                {quizAttempts.length === 0 ? (
                  <AppCard variant="muted">
                    <AppText variant="caption" tone="secondary">
                      Complete a quiz to track your score history and topic mastery here.
                    </AppText>
                  </AppCard>
                ) : (
                  quizAttempts.slice(0, 10).map((att) => (
                    <AppCard key={att.id}>
                      <View style={styles.rowBetween}>
                        <AppText variant="subheading" style={styles.flex1}>
                          {att.topicLabel}
                        </AppText>
                        <StatusBadge
                          label={`${att.score}/${att.total} (${att.percent}%)`}
                          tone={att.percent >= 70 ? 'success' : 'warning'}
                        />
                      </View>
                      <AppText variant="micro" tone="muted">
                        {new Date(att.completedAt).toLocaleString('en-IN')}
                      </AppText>
                    </AppCard>
                  ))
                )}
              </>
            ) : quizFinished ? (
              <AppCard variant="tinted">
                <StatusBadge label="Quiz Completed" tone="success" icon="trophy-outline" />
                <AppText variant="title" tone="brand">
                  Score: {score} / {questions.length} (
                  {questions.length > 0 ? Math.round((score / questions.length) * 100) : 0}%)
                </AppText>
                <AppText variant="caption" tone="primary">
                  Your result has been saved to Score History and updates your topic mastery.
                </AppText>
                <View style={styles.rowWrap}>
                  <AppButton
                    label="Try Again"
                    icon="refresh-outline"
                    onPress={() => startQuiz(quizTopic)}
                  />
                  <AppButton
                    label="Back to Quizzes"
                    variant="outline"
                    onPress={() => setQuizActive(false)}
                  />
                </View>
              </AppCard>
            ) : currentQuestion ? (
              <AppCard>
                <View style={styles.rowBetween}>
                  <StatusBadge
                    label={`Question ${questionIndex + 1} of ${questions.length}`}
                    tone="secondary"
                  />
                  <StatusBadge
                    label={
                      currentQuestion.type === 'true_false'
                        ? 'True / False'
                        : currentQuestion.type === 'scenario'
                          ? 'Scenario'
                          : 'Multiple Choice'
                    }
                    tone="info"
                  />
                </View>

                <AppText variant="heading">{currentQuestion.prompt}</AppText>

                <View style={styles.optionsWrap}>
                  {currentQuestion.options.map((opt, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;
                    const revealed = selectedOption !== null;
                    const bg = revealed
                      ? isCorrect
                        ? colors.successSoft
                        : isSelected
                          ? colors.errorSoft
                          : colors.surface
                      : colors.surfaceElevated;
                    const border = revealed
                      ? isCorrect
                        ? colors.success
                        : isSelected
                          ? colors.error
                          : colors.border
                      : colors.borderStrong;

                    return (
                      <Pressable
                        key={opt}
                        onPress={() => handleSelectOption(idx)}
                        disabled={revealed}
                        style={[styles.optionBtn, { backgroundColor: bg, borderColor: border }]}
                      >
                        <AppText variant="bodyStrong">{opt}</AppText>
                      </Pressable>
                    );
                  })}
                </View>

                {selectedOption !== null ? (
                  <>
                    <InfoCallout
                      tone={selectedOption === currentQuestion.correctIndex ? 'success' : 'warning'}
                      title={
                        selectedOption === currentQuestion.correctIndex
                          ? 'Correct!'
                          : 'Good try — here is why:'
                      }
                      message={currentQuestion.explanation}
                    />
                    <AppButton
                      label={
                        questionIndex + 1 < questions.length ? 'Next Question' : 'Finish Quiz'
                      }
                      icon="arrow-forward"
                      fullWidth
                      onPress={handleNextQuestion}
                    />
                  </>
                ) : null}

                <AppButton
                  label="Exit Quiz"
                  size="sm"
                  variant="ghost"
                  onPress={() => setQuizActive(false)}
                />
              </AppCard>
            ) : null}
          </>
        ) : null}

        {/* TAB 3: DIGITAL SEVA ACADEMY */}
        {tab === 'digital_seva' ? (
          <>
            <InfoCallout
              tone="warning"
              title="Safe Official Portal Guidance"
              message="Gramvia teaches you how to use official platforms safely and links directly to them. It NEVER copies protected logins, OTP flows, or government transactions."
            />

            {DIGITAL_SEVA_PLATFORMS.map((plat) => (
              <AppCard key={plat.id}>
                <StatusBadge label="Official Platform" tone="secondary" icon="globe-outline" />
                <AppText variant="heading">{plat.name}</AppText>
                <AppText variant="body" tone="secondary">
                  {plat.purpose}
                </AppText>
                <AppText variant="caption" weight="700">
                  Best For:{' '}
                  <AppText variant="caption" tone="secondary">
                    {plat.whoUsesIt}
                  </AppText>
                </AppText>
                <AppText variant="caption" weight="700" tone="brand">
                  Guided Steps:
                </AppText>
                {plat.guidedSteps.map((step, idx) => (
                  <AppText key={step} variant="caption" tone="primary">
                    {idx + 1}. {step}
                  </AppText>
                ))}
                <InfoCallout tone="info" title="Safety Reminder" message={plat.safetyReminder} />
                <AppButton
                  label={`Open ${plat.name}`}
                  size="sm"
                  icon="open-outline"
                  onPress={() => void Linking.openURL(plat.officialUrl)}
                />
                <SourceMetaCard source={plat.source} compact />
              </AppCard>
            ))}
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { padding: SPACING.lg, gap: SPACING.md, paddingBottom: SPACING.xxxl },
  tabRow: { flexDirection: 'row', gap: SPACING.xs + 2 },
  tabBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    paddingVertical: SPACING.sm + 2,
    paddingHorizontal: SPACING.xs,
  },
  moduleHeader: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  moduleBody: { gap: SPACING.sm, paddingTop: SPACING.xs },
  rowWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.xs + 2, alignItems: 'center' },
  rowBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACING.sm,
    flexWrap: 'wrap',
  },
  optionsWrap: { gap: SPACING.sm },
  optionBtn: {
    borderRadius: RADIUS.sm,
    borderWidth: 1.5,
    padding: SPACING.md,
  },
  flex1: { flex: 1 },
});
