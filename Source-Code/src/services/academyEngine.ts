import { QUIZ_QUESTIONS } from '@/data/academy';
import type { LearningTopicId, QuizAttempt, QuizQuestion } from '@/types/civic';

export function getQuizQuestionsForTopic(topicId: LearningTopicId | 'mixed'): QuizQuestion[] {
  if (topicId === 'mixed') {
    return [...QUIZ_QUESTIONS];
  }
  return QUIZ_QUESTIONS.filter((q) => q.topicId === topicId);
}

export type MasteryTier = 'Not Started' | 'Beginner' | 'Learning' | 'Proficient' | 'Mastered';

export function getMasteryTier(bestPercent: number | null): MasteryTier {
  if (bestPercent === null) return 'Not Started';
  if (bestPercent >= 90) return 'Mastered';
  if (bestPercent >= 70) return 'Proficient';
  if (bestPercent >= 40) return 'Learning';
  return 'Beginner';
}

export function computeTopicMastery(
  attempts: readonly QuizAttempt[],
  topicId: LearningTopicId,
): { attemptsCount: number; bestPercent: number | null; tier: MasteryTier } {
  const relevant = attempts.filter((a) => a.topicId === topicId);
  if (relevant.length === 0) {
    return { attemptsCount: 0, bestPercent: null, tier: 'Not Started' };
  }
  const bestPercent = Math.max(...relevant.map((a) => a.percent));
  return {
    attemptsCount: relevant.length,
    bestPercent,
    tier: getMasteryTier(bestPercent),
  };
}
