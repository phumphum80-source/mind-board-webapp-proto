import React, { useState, useEffect } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { getQuestions, addQuestion, toggleQuestionFavorite, updateQuestion, deleteQuestion, Question } from '../features/reflection/api/questionApi';

const checkIsTauri = () => typeof window !== 'undefined' && (window as any).__TAURI_INTERNALS__ !== undefined;

export default function Settings() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState('daily');
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState('all');

  // Billboard State
  const [billboardOpen, setBillboardOpen] = useState(() => localStorage.getItem('billboard_open') === 'true');
  const [billboardOpacity, setBillboardOpacity] = useState(() => Number(localStorage.getItem('billboard_opacity') || '0.85'));
  const [billboardSpeed, setBillboardSpeed] = useState(() => Number(localStorage.getItem('billboard_speed') || '15'));
  const [billboardType, setBillboardType] = useState(() => localStorage.getItem('billboard_type') || 'insight');

  const handleBillboardToggle = async (open: boolean) => {
    setBillboardOpen(open);
    localStorage.setItem('billboard_open', String(open));
    if (checkIsTauri()) {
      try {
        await invoke('toggle_billboard', { open });
      } catch (e) {
        console.error('Failed to toggle billboard:', e);
        alert('전광판 제어 실패 (에러 메시지): ' + e);
      }
    }
  };

  const handleOpacityChange = (val: number) => {
    setBillboardOpacity(val);
    localStorage.setItem('billboard_opacity', String(val));
  };

  const handleSpeedChange = (val: number) => {
    setBillboardSpeed(val);
    localStorage.setItem('billboard_speed', String(val));
  };

  const handleTypeChange = (val: string) => {
    setBillboardType(val);
    localStorage.setItem('billboard_type', val);
  };

  const loadQuestions = async () => {
    try {
      const list = await getQuestions();
      setQuestions(list);
    } catch (e) {
      console.error('Failed to load questions:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuestions();
  }, []);

  const handleAddQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;

    try {
      await addQuestion(newCategory, newContent.trim());
      setNewContent('');
      await loadQuestions();
    } catch (e) {
      alert('질문을 추가하는 데 실패했어: ' + e);
    }
  };

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editContent, setEditContent] = useState('');

  const handleStartEdit = (id: number, content: string) => {
    setEditingId(id);
    setEditContent(content);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditContent('');
  };

  const handleSaveEdit = async (id: number) => {
    if (!editContent.trim()) return;
    try {
      await updateQuestion(id, editContent.trim());
      setEditingId(null);
      setEditContent('');
      await loadQuestions();
    } catch (e) {
      alert('질문을 수정하는 데 실패했어: ' + e);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('정말로 이 질문을 보관함에서 삭제할래? 🌸')) return;
    try {
      await deleteQuestion(id);
      await loadQuestions();
    } catch (e) {
      alert('질문을 삭제하는 데 실패했어: ' + e);
    }
  };

  const handleToggleFavorite = async (id: number) => {
    try {
      await toggleQuestionFavorite(id);
      // Optimistic update
      setQuestions(prev =>
        prev.map(q => (q.id === id ? { ...q, is_favorite: q.is_favorite === 1 ? 0 : 1 } : q))
      );
    } catch (e) {
      alert('즐겨찾기 토글 실패: ' + e);
    }
  };

  const cardStyle = "rounded-2xl p-6 sticker-shadow mb-6 border border-transparent";
  const inputStyle = "bg-transparent border-none rounded-xl px-3 py-2 text-sm text-on-background placeholder-on-surface-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all w-full";

  return (
    <div className="w-full max-w-[800px] mx-auto px-4 py-8 flex flex-col pb-24 font-gowun-dodum">
      
      {/* Page Title */}
      <h2 className="font-headline-md text-2xl font-bold mb-6 text-on-background flex items-center gap-2">
        <span className="material-symbols-outlined text-primary text-[28px]">settings</span>
        설정
      </h2>

      {/* 1. 나만의 질문 추가하기 Card (Kitsch Lavender) */}
      <div className={`${cardStyle} kitsch-bg-lavender relative`}>
        <div className="absolute -top-3 left-6 w-20 h-5 bg-secondary-fixed/40 kitsch-masking-tape rotate-1"></div>
        <h3 className="font-bold text-lg text-on-surface mb-4 flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[20px]">add_circle</span>
          나만의 질문 추가하기
        </h3>
        
        <form onSubmit={handleAddQuestion} className="flex flex-col gap-4">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Category selection */}
            <div className="w-full md:w-1/4 bg-white/50 dark:bg-surface-container/50 rounded-xl px-2 py-1 flex items-center">
              <select 
                value={newCategory} 
                onChange={(e) => setNewCategory(e.target.value)}
                className="bg-transparent border-none w-full text-sm font-bold text-on-surface focus:outline-none p-1.5 cursor-pointer dark:bg-surface-container-high"
              >
                <option value="daily">매일 질문</option>
                <option value="weekly">매주 질문</option>
                <option value="monthly">매월 질문</option>
              </select>
            </div>
            
            {/* Content Input */}
            <div className="w-full md:w-3/4 bg-white/50 dark:bg-surface-container/50 rounded-xl flex items-center">
              <input 
                type="text"
                placeholder="일기 쓸 때 나를 돌아볼 수 있는 따뜻한 질문을 만들어봐..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                className={inputStyle}
              />
            </div>
          </div>
          
          <div className="flex justify-end">
            <button 
              type="submit"
              className="bg-[#625981] hover:bg-[#4a4168] text-white rounded-full px-5 py-2 font-bold text-xs tracking-wider flex items-center gap-1 sticker-shadow transition-colors"
            >
              <span className="material-symbols-outlined text-[14px]">save</span>
              질문 추가하기
            </button>
          </div>
        </form>
      </div>

      {/* 2. 질문 보관함 리스트 Card (Kitsch Teal) */}
      <div className={`${cardStyle} kitsch-bg-teal relative`}>
        <div className="absolute -top-3 right-6 w-20 h-5 bg-tertiary-fixed/40 kitsch-masking-tape -rotate-2"></div>
        <h3 className="font-bold text-lg text-on-surface mb-4 flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[20px]">inventory_2</span>
          질문 보관함
        </h3>

        {loading ? (
          <p className="text-on-surface-variant/60 text-sm text-center py-6">질문 라이브러리를 불러오는 중...</p>
        ) : questions.length === 0 ? (
          <p className="text-on-surface-variant/60 text-sm text-center py-6">보관함이 비어있어. 첫 질문을 추가해보겠어?</p>
        ) : (
          <div>
            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-4">
              {[
                { id: 'all', label: '전체' },
                { id: 'daily', label: '매일' },
                { id: 'weekly', label: '매주' },
                { id: 'monthly', label: '매월' },
                { id: 'favorite', label: '★ 즐겨찾기' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilterCategory(tab.id)}
                  className={`px-3 py-1 rounded-full text-[11px] font-bold transition-all ${
                    filterCategory === tab.id
                      ? 'bg-primary text-white shadow-sm scale-105'
                      : 'bg-white/40 dark:bg-surface-container/40 text-on-surface hover:bg-white/60 dark:hover:bg-surface-container/60'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Scrollable Questions list */}
            {questions.filter(q => {
              if (filterCategory === 'all') return true;
              if (filterCategory === 'favorite') return q.is_favorite === 1;
              return q.category === filterCategory;
            }).length === 0 ? (
              <p className="text-on-surface-variant/60 text-sm text-center py-6">필터에 해당하는 질문이 보관함에 없어. 🌸</p>
            ) : (
              <div className="flex flex-col gap-3 max-h-[280px] overflow-y-auto pr-1">
                {questions
                  .filter(q => {
                    if (filterCategory === 'all') return true;
                    if (filterCategory === 'favorite') return q.is_favorite === 1;
                    return q.category === filterCategory;
                  })
                  .map((q) => {
                    const isEditing = editingId === q.id;
                    return (
                      <div 
                        key={q.id} 
                        className="bg-white/60 dark:bg-surface-container-low/60 p-4 rounded-xl shadow-sm border border-outline-variant/10 flex items-center justify-between hover:bg-white/80 dark:hover:bg-surface-container-low/80 transition-colors"
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0 mr-2">
                          {/* Favorite toggle star */}
                          <button 
                            onClick={() => q.id && handleToggleFavorite(q.id)}
                            className="text-yellow-500 hover:scale-110 transition-transform flex-shrink-0"
                            disabled={isEditing}
                          >
                            <span 
                              className="material-symbols-outlined text-[24px]"
                              style={{ fontVariationSettings: q.is_favorite === 1 ? "'FILL' 1" : "'FILL' 0" }}
                            >
                              star
                            </span>
                          </button>
                          
                          {/* Category Badge */}
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider flex-shrink-0 text-white kitsch-rotation-1 ${
                            q.category === 'daily' ? 'bg-[#7ba99c]' :
                            q.category === 'weekly' ? 'bg-[#625981]' :
                            'bg-[#caad4a]'
                          }`}>
                            {q.category === 'daily' ? '매일' : q.category === 'weekly' ? '매주' : '매월'}
                          </span>
                          
                          {/* Question Content or Input */}
                          {isEditing ? (
                            <input 
                              type="text"
                              value={editContent}
                              onChange={(e) => setEditContent(e.target.value)}
                              className="flex-1 text-sm font-medium text-on-surface bg-white/90 dark:bg-surface-container-lowest/90 border border-primary/20 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-primary/20"
                              autoFocus
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') q.id && handleSaveEdit(q.id);
                                if (e.key === 'Escape') handleCancelEdit();
                              }}
                            />
                          ) : (
                            <span className="text-sm font-medium text-on-surface truncate">{q.content}</span>
                          )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-1 flex-shrink-0">
                          {isEditing ? (
                            <>
                              <button 
                                onClick={() => q.id && handleSaveEdit(q.id)}
                                className="text-green-600 dark:text-green-400 hover:scale-110 transition-transform p-1.5 rounded-full cursor-pointer flex items-center justify-center"
                                title="저장"
                              >
                                <span className="material-symbols-outlined text-[20px]">check</span>
                              </button>
                              <button 
                                onClick={handleCancelEdit}
                                className="text-red-500 dark:text-red-400 hover:scale-110 transition-transform p-1.5 rounded-full cursor-pointer flex items-center justify-center"
                                title="취소"
                              >
                                <span className="material-symbols-outlined text-[20px]">close</span>
                              </button>
                            </>
                          ) : (
                            <>
                              <button 
                                onClick={() => q.id && handleStartEdit(q.id, q.content)}
                                className="text-on-surface-variant hover:text-primary hover:scale-110 transition-transform p-1.5 rounded-full cursor-pointer flex items-center justify-center"
                                title="수정"
                              >
                                <span className="material-symbols-outlined text-[20px]">edit</span>
                              </button>
                              <button 
                                onClick={() => q.id && handleDelete(q.id)}
                                className="text-on-surface-variant hover:text-red-500 hover:scale-110 transition-transform p-1.5 rounded-full cursor-pointer flex items-center justify-center"
                                title="삭제"
                              >
                                <span className="material-symbols-outlined text-[20px]">delete</span>
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3. 바탕화면 전광판 제어 Card (Kitsch Peach) */}
      <div className={`${cardStyle} kitsch-bg-peach relative mb-12`}>
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-5 bg-primary/20 kitsch-masking-tape rotate-1"></div>
        <h3 className="font-bold text-lg text-on-surface mb-2 flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[20px]">ad_units</span>
          바탕화면 전광판 설정 (Billboard)
        </h3>
        <p className="text-[10px] text-on-surface-variant/60 mb-5 leading-normal">
          바탕화면에 투명하게 띄워 최근 일기 통찰이나 인생 테마를 흐르게 만드는 제어 패널이야.
        </p>

        <div className="flex flex-col gap-5">
          {/* Toggle Switch */}
          <div className="flex justify-between items-center bg-white/40 dark:bg-surface-container/40 p-4 rounded-xl border border-outline-variant/10">
            <div>
              <span className="text-sm font-bold text-on-surface block">전광판 화면 표시</span>
              <span className="text-[10px] text-on-surface-variant/60">바탕화면에 전광판 창을 띄웁니다.</span>
            </div>
            <button 
              onClick={() => handleBillboardToggle(!billboardOpen)}
              className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none ${
                billboardOpen ? 'bg-primary' : 'bg-on-surface-variant/20'
              }`}
            >
              <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                billboardOpen ? 'translate-x-6' : 'translate-x-0'
              }`} />
            </button>
          </div>

          {billboardOpen && (
            <div className="flex flex-col gap-4 bg-white/30 dark:bg-surface-container/30 p-4 rounded-xl border border-outline-variant/10">
              
              {/* Type Dropdown */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-on-surface-variant">표시할 메시지 유형</label>
                <div className="bg-white/50 dark:bg-surface-container/50 rounded-xl px-2 py-1 flex items-center">
                  <select 
                    value={billboardType} 
                    onChange={(e) => handleTypeChange(e.target.value)}
                    className="bg-transparent border-none w-full text-xs font-bold text-on-surface focus:outline-none p-1.5 cursor-pointer dark:bg-surface-container-high"
                  >
                    <option value="insight">최근 일기 및 통찰 요약</option>
                    <option value="theme">나의 핵심 인생 테마</option>
                    <option value="quote">힐링 한 줄 명언 성단</option>
                  </select>
                </div>
              </div>

              {/* Opacity Slider */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-[10px] font-bold text-on-surface-variant">
                  <span>투명도 (배경 불투명도)</span>
                  <span>{Math.round(billboardOpacity * 100)}%</span>
                </div>
                <input 
                  type="range" 
                  min="0.2" 
                  max="1.0" 
                  step="0.05"
                  value={billboardOpacity}
                  onChange={(e) => handleOpacityChange(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer animate-none bg-black/10 h-1 rounded-lg appearance-none"
                />
              </div>

              {/* Speed Slider */}
              <div className="flex flex-col gap-1">
                <div className="flex justify-between text-[10px] font-bold text-on-surface-variant">
                  <span>스크롤 속도 (한 바퀴 도는 시간)</span>
                  <span>{billboardSpeed}초 (낮을수록 빠름)</span>
                </div>
                <input 
                  type="range" 
                  min="5" 
                  max="30" 
                  step="1"
                  value={billboardSpeed}
                  onChange={(e) => handleSpeedChange(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer animate-none bg-black/10 h-1 rounded-lg appearance-none"
                />
              </div>

            </div>
          )}
        </div>
      </div>

    </div>
  );
}
