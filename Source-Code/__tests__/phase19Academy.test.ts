import { DIGITAL_SEVA_PLATFORMS, LEARNING_MODULES, QUIZ_QUESTIONS } from '@/data/academy';
import {
  computeTopicMastery,
  getMasteryTier,
  getQuizQuestionsForTopic,
} from '@/services/academyEngine';
import type { QuizAttempt } from '@/types/civic';

describe('Phase 19 — Civic learning, quizzes & Digital Seva Academy', () => {
  it('includes all 8 required learning modules with lessons and takeaways', () => {
    expect(LEARNING_MODULES.length).toBe(8);
    for (const mod of LEARNING_MODULES) {
      expect(mod.lessons.length).toBeGreaterThanOrEqual(3);
      expect(mod.keyTakeaway.length).toBeGreaterThan(10);
    }
  });

  it('provides MCQ, True/False, and Scenario questions covering every topic', () => {
    const types = new Set(QUIZ_QUESTIONS.map((q) => q.type));
    expect(types.has('mcq')).toBe(true);
    expect(types.has('true_false')).toBe(true);
    expect(types.has('scenario')).toBe(true);

    for (const mod of LEARNING_MODULES) {
      expect(getQuizQuestionsForTopic(mod.id).length).toBeGreaterThanOrEqual(1);
    }
    expect(getQuizQuestionsForTopic('mixed').length).toBe(QUIZ_QUESTIONS.length);
  });

  it('computes topic mastery tiers accurately from score history', () => {
    expect(getMasteryTier(null)).toBe('Not Started');
    expect(getMasteryTier(30)).toBe('Beginner');
    expect(getMasteryTier(55)).toBe('Learning');
    expect(getMasteryTier(75)).toBe('Proficient');
    expect(getMasteryTier(95)).toBe('Mastered');

    const attempts: QuizAttempt[] = [
      {
        id: '1',
        topicId: 'online-safety',
        topicLabel: 'Online Safety',
        score: 1,
        total: 2,
        percent: 50,
        completedAt: '2026-12-24T10:00:00Z',
      },
      {
        id: '2',
        topicId: 'online-safety',
        topicLabel: 'Online Safety',
        score: 2,
        total: 2,
        percent: 100,
        completedAt: '2026-12-24T10:05:00Z',
      },
    ];
    const mastery = computeTopicMastery(attempts, 'online-safety');
    expect(mastery.attemptsCount).toBe(2);
    expect(mastery.bestPercent).toBe(100);
    expect(mastery.tier).toBe('Mastered');
  });

  it('covers UMANG, TN e-Sevai, DigiLocker, MyGov, and CPGRAMS with official HTTPS links', () => {
    const names = DIGITAL_SEVA_PLATFORMS.map((p) => p.name.toLowerCase()).join(' ');
    expect(names).toContain('umang');
    expect(names).toContain('e-sevai');
    expect(names).toContain('digilocker');
    expect(names).toContain('mygov');
    expect(names).toContain('cpgrams');

    for (const plat of DIGITAL_SEVA_PLATFORMS) {
      expect(plat.officialUrl).toMatch(/^https:\/\//);
      expect(plat.guidedSteps.length).toBeGreaterThanOrEqual(3);
    }
  });
});
