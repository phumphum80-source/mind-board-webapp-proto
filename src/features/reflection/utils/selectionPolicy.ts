import { Question } from '../api/questionApi';
import { Diary } from '../api/diaryApi';

/**
 * Recommends a question based on the selection policy:
 * 1. Exclude questions answered in the last 5 diaries to prevent repetition.
 * 2. Filter by category/period (default to 'daily' for normal diaries).
 * 3. Give 70% probability weight to favorite questions if they exist.
 */
export function selectRecommendedQuestion(
  questions: Question[],
  diaries: Diary[],
  period: string = 'daily'
): Question | null {
  if (questions.length === 0) return null;

  // 1. Get IDs of questions answered in the last 5 diaries
  const recentQuestionIds = diaries
    .slice(0, 5)
    .map(d => d.question_id)
    .filter((id): id is number => id !== undefined && id !== null);

  // 2. Filter questions by period/category and exclude recently used ones
  let candidates = questions.filter(
    q => q.category === period && !recentQuestionIds.includes(q.id!)
  );

  // Fallback: If ALL questions in this category are excluded, reset filter to allow repetition rather than returning nothing
  if (candidates.length === 0) {
    candidates = questions.filter(q => q.category === period);
  }

  // Fallback 2: If still no candidates, check any category
  if (candidates.length === 0) {
    candidates = questions;
  }

  if (candidates.length === 0) return null;

  // 3. Weighting favorites (70% chance to choose a favorite if any exist)
  const favorites = candidates.filter(q => q.is_favorite === 1);
  const nonFavorites = candidates.filter(q => q.is_favorite !== 1);

  if (favorites.length > 0 && Math.random() < 0.7) {
    const randomIndex = Math.floor(Math.random() * favorites.length);
    return favorites[randomIndex];
  } else {
    const pool = nonFavorites.length > 0 ? nonFavorites : candidates;
    const randomIndex = Math.floor(Math.random() * pool.length);
    return pool[randomIndex];
  }
}
