import { invoke } from '@tauri-apps/api/core';

export interface Question {
  id?: number;
  category?: string;
  content: string;
  is_favorite: number;
  created_at?: string;
  updated_at?: string;
}

const isTauri = typeof window !== 'undefined' && (window as any).__TAURI_INTERNALS__ !== undefined;
const LOCAL_STORAGE_KEY = 'mindboard_questions_fallback';

const DEFAULT_QUESTIONS: Question[] = [
  { id: 1, category: 'daily', content: '오늘 당신이 자신을 위해 한 가장 친절한 일은 무엇인가요?', is_favorite: 0 },
  { id: 2, category: 'daily', content: '오늘 하루 중 가장 마음이 가벼웠던 순간은 언제인가요?', is_favorite: 0 },
  { id: 3, category: 'daily', content: '오늘 누군가에게 들은 말 중 기억에 남는 한마디가 있나요?', is_favorite: 0 },
  { id: 4, category: 'daily', content: '오늘 있었던 작은 성취나 잘 해낸 일은 무엇인가요?', is_favorite: 0 },
  { id: 5, category: 'daily', content: '오늘 나를 힘들게 했던 감정을 한 단어로 요약한다면?', is_favorite: 0 },
  { id: 6, category: 'weekly', content: '이번 주를 돌아보며 나 자신에게 칭찬하고 싶은 행동은 무엇인가요?', is_favorite: 0 },
  { id: 7, category: 'weekly', content: '이번 주에 새롭게 시도해보았거나 배운 점이 있나요?', is_favorite: 0 },
  { id: 8, category: 'weekly', content: '이번 주에 고마웠던 주변 사람들과 그 이유는 무엇인가요?', is_favorite: 0 },
  { id: 9, category: 'monthly', content: '이번 달의 나를 대표하는 세 가지 키워드는 무엇인가요?', is_favorite: 0 },
  { id: 10, category: 'monthly', content: '이번 달에 겪은 가장 큰 변화와 그 변화가 내게 준 배움은 무엇인가요?', is_favorite: 0 },
];

function getLocalStorageQuestions(): Question[] {
  const data = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (!data) {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(DEFAULT_QUESTIONS));
    return DEFAULT_QUESTIONS;
  }
  try {
    return JSON.parse(data);
  } catch (e) {
    return DEFAULT_QUESTIONS;
  }
}

function saveLocalStorageQuestions(questions: Question[]) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(questions));
}

export async function getQuestions(): Promise<Question[]> {
  if (isTauri) {
    try {
      return await invoke<Question[]>('get_questions');
    } catch (e) {
      console.error('Failed to get questions via Tauri:', e);
    }
  }
  return getLocalStorageQuestions();
}

export async function addQuestion(category: string, content: string): Promise<number> {
  if (isTauri) {
    try {
      return await invoke<number>('add_question', { category, content });
    } catch (e) {
      console.error('Failed to add question via Tauri:', e);
      throw e;
    }
  }

  const questions = getLocalStorageQuestions();
  const newId = Date.now();
  const nowStr = new Date().toISOString();
  const newQ: Question = {
    id: newId,
    category,
    content,
    is_favorite: 0,
    created_at: nowStr,
    updated_at: nowStr,
  };
  questions.push(newQ);
  saveLocalStorageQuestions(questions);
  return newId;
}

export async function toggleQuestionFavorite(id: number): Promise<void> {
  if (isTauri) {
    try {
      await invoke<void>('toggle_question_favorite', { id });
      return;
    } catch (e) {
      console.error('Failed to toggle question favorite via Tauri:', e);
      throw e;
    }
  }

  const questions = getLocalStorageQuestions();
  const index = questions.findIndex(q => q.id === id);
  if (index !== -1) {
    questions[index].is_favorite = questions[index].is_favorite === 1 ? 0 : 1;
    questions[index].updated_at = new Date().toISOString();
    saveLocalStorageQuestions(questions);
  }
}

export async function updateQuestion(id: number, content: string): Promise<void> {
  if (isTauri) {
    try {
      await invoke<void>('update_question', { id, content });
      return;
    } catch (e) {
      console.error('Failed to update question via Tauri:', e);
    }
  }

  const questions = getLocalStorageQuestions();
  const index = questions.findIndex(q => q.id === id);
  if (index !== -1) {
    questions[index].content = content;
    questions[index].updated_at = new Date().toISOString();
    saveLocalStorageQuestions(questions);
  }
}

export async function deleteQuestion(id: number): Promise<void> {
  if (isTauri) {
    try {
      await invoke<void>('delete_question', { id });
      return;
    } catch (e) {
      console.error('Failed to delete question via Tauri:', e);
    }
  }

  const questions = getLocalStorageQuestions();
  const filtered = questions.filter(q => q.id !== id);
  saveLocalStorageQuestions(filtered);
}

