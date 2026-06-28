import { invoke } from '@tauri-apps/api/core';
import { Diary } from './diaryApi';

const isTauri = typeof window !== 'undefined' && (window as any).__TAURI_INTERNALS__ !== undefined;

export interface Theme {
  id?: number;
  name: string;
  confidence: number;
  last_detected: string;
  updated_at: string;
}

const themeRules = [
  { name: "자기계발 / 학습", keywords: ["공부", "배움", "개발", "프로그래밍", "코딩", "독서", "강의", "연습"], baseConfidence: 0.90 },
  { name: "인간관계 / 소통", keywords: ["친구", "대화", "가족", "동료", "소통", "사람", "이야기", "연인"], baseConfidence: 0.85 },
  { name: "번아웃 / 멘탈 관리", keywords: ["힘들", "피곤", "지침", "스트레스", "우울", "쉬고 싶", "고민", "걱정"], baseConfidence: 0.95 },
  { name: "신체 건강 / 운동", keywords: ["운동", "헬스", "산책", "달리기", "러닝", "건강", "식단", "요가", "수영"], baseConfidence: 0.80 },
  { name: "일상의 소소한 행복", keywords: ["커피", "카페", "맛집", "영화", "여행", "휴식", "행복", "맛있는"], baseConfidence: 0.75 },
];

export async function getThemes(): Promise<Theme[]> {
  if (isTauri) {
    try {
      return await invoke<Theme[]>('get_themes');
    } catch (e) {
      console.error('Failed to get themes:', e);
    }
  }

  // Browser Fallback: Dynamically compute themes from localStorage diaries
  const localDiariesStr = localStorage.getItem('mindboard_diaries_fallback') || '[]';
  const diaries: Diary[] = JSON.parse(localDiariesStr);
  
  const themeMap = new Map<string, { count: number; lastDetected: string }>();

  diaries.forEach(d => {
    const combinedText = (
      (d.one_line_thought || '') +
      (d.energy_positive || '') +
      (d.energy_negative || '') +
      (d.meaningful_moment || '') +
      (d.success || '') +
      (d.improvement || '') +
      (d.tomorrow_insight || '') +
      (d.question_answer || '')
    ).toLowerCase();

    themeRules.forEach(rule => {
      const matched = rule.keywords.some(kw => combinedText.includes(kw));
      if (matched) {
        const prev = themeMap.get(rule.name) || { count: 0, lastDetected: d.date };
        themeMap.set(rule.name, {
          count: prev.count + 1,
          lastDetected: d.date > prev.lastDetected ? d.date : prev.lastDetected,
        });
      }
    });
  });

  const now = new Date().toISOString();
  const list: Theme[] = [];
  themeRules.forEach((rule, idx) => {
    const stats = themeMap.get(rule.name);
    if (stats) {
      const confidence = Math.min(1.0, rule.baseConfidence + (stats.count - 1) * 0.05);
      list.push({
        id: idx + 1,
        name: rule.name,
        confidence,
        last_detected: stats.lastDetected,
        updated_at: now,
      });
    }
  });
  return list.sort((a, b) => b.confidence - a.confidence);
}

export async function getDiaryThemes(diaryId: number): Promise<Theme[]> {
  if (isTauri) {
    try {
      return await invoke<Theme[]>('get_diary_themes', { diaryId });
    } catch (e) {
      console.error('Failed to get diary themes:', e);
    }
  }

  // Browser Fallback
  const themes = await getThemes();
  const localDiariesStr = localStorage.getItem('mindboard_diaries_fallback') || '[]';
  const diaries: Diary[] = JSON.parse(localDiariesStr);
  const diary = diaries.find(d => d.id === diaryId);
  if (!diary) return [];

  const combinedText = (
    (diary.one_line_thought || '') +
    (diary.energy_positive || '') +
    (diary.energy_negative || '') +
    (diary.meaningful_moment || '') +
    (diary.success || '') +
    (diary.improvement || '') +
    (diary.tomorrow_insight || '') +
    (diary.question_answer || '')
  ).toLowerCase();

  return themes.filter(theme => {
    const rule = themeRules.find(r => r.name === theme.name);
    return rule ? rule.keywords.some(kw => combinedText.includes(kw)) : false;
  });
}

export async function searchDiaries(query: string): Promise<Diary[]> {
  if (isTauri) {
    try {
      return await invoke<Diary[]>('search_diaries', { query });
    } catch (e) {
      console.error('Failed to search diaries:', e);
      throw e;
    }
  }

  // Browser Fallback: filter diaries locally
  const localDiariesStr = localStorage.getItem('mindboard_diaries_fallback') || '[]';
  const diaries: Diary[] = JSON.parse(localDiariesStr);
  if (!query.trim()) return diaries;

  const lowerQuery = query.toLowerCase();
  return diaries.filter(d => {
    return (
      (d.one_line_thought || '').toLowerCase().includes(lowerQuery) ||
      (d.energy_positive || '').toLowerCase().includes(lowerQuery) ||
      (d.energy_negative || '').toLowerCase().includes(lowerQuery) ||
      (d.meaningful_moment || '').toLowerCase().includes(lowerQuery) ||
      (d.success || '').toLowerCase().includes(lowerQuery) ||
      (d.improvement || '').toLowerCase().includes(lowerQuery) ||
      (d.tomorrow_insight || '').toLowerCase().includes(lowerQuery) ||
      (d.question_answer || '').toLowerCase().includes(lowerQuery)
    );
  });
}
