import { invoke } from '@tauri-apps/api/core';

export interface Diary {
  id?: number;
  date: string;
  one_line_thought?: string;
  energy?: number;
  focus?: number;
  mood?: number;
  sleep?: number;
  energy_positive?: string;
  energy_negative?: string;
  meaningful_moment?: string;
  success?: string;
  improvement?: string;
  tomorrow_insight?: string;
  question_id?: number;
  question_answer?: string;
  youtube?: string;
  created_at?: string;
  updated_at?: string;
  deleted_at?: string;
}

// Detect if running inside the Tauri shell
const isTauri = typeof window !== 'undefined' && (window as any).__TAURI_INTERNALS__ !== undefined;

const LOCAL_STORAGE_KEY = 'mindboard_diaries_fallback';

function getLocalStorageDiaries(): Diary[] {
  const data = localStorage.getItem(LOCAL_STORAGE_KEY);
  if (!data) return [];
  try {
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

function saveLocalStorageDiaries(diaries: Diary[]) {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(diaries));
}

export async function saveDiary(diary: Diary): Promise<number> {
  if (isTauri) {
    try {
      return await invoke<number>('save_diary', { diary });
    } catch (error) {
      console.error('Failed to save diary via Tauri:', error);
      throw error;
    }
  }

  // Fallback to LocalStorage
  const diaries = getLocalStorageDiaries();
  const nowStr = new Date().toISOString();
  
  if (diary.id) {
    const index = diaries.findIndex(d => d.id === diary.id);
    if (index !== -1) {
      diaries[index] = {
        ...diaries[index],
        ...diary,
        updated_at: nowStr,
      };
      saveLocalStorageDiaries(diaries);
      return diary.id;
    }
  }
  
  const newId = Date.now();
  const newDiary: Diary = {
    ...diary,
    id: newId,
    created_at: nowStr,
    updated_at: nowStr,
  };
  diaries.unshift(newDiary);
  saveLocalStorageDiaries(diaries);
  return newId;
}

export async function getDiaries(): Promise<Diary[]> {
  if (isTauri) {
    try {
      return await invoke<Diary[]>('get_diaries');
    } catch (error) {
      console.error('Failed to fetch diaries via Tauri:', error);
      // Fallback on error
    }
  }

  return getLocalStorageDiaries()
    .filter(d => !d.deleted_at)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function deleteDiary(id: number): Promise<void> {
  if (isTauri) {
    try {
      return await invoke<void>('delete_diary', { id });
    } catch (error) {
      console.error('Failed to delete diary via Tauri:', error);
      throw error;
    }
  }

  const diaries = getLocalStorageDiaries();
  const index = diaries.findIndex(d => d.id === id);
  if (index !== -1) {
    diaries[index].deleted_at = new Date().toISOString();
    saveLocalStorageDiaries(diaries);
  }
}
