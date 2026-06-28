import React, { useState, useEffect } from 'react';
import { saveDiary, getDiaries } from '../api/diaryApi';
import { getQuestions, Question } from '../api/questionApi';
import { selectRecommendedQuestion } from '../utils/selectionPolicy';

export default function ReflectionForm({ onSaveSuccess }: { onSaveSuccess?: () => void }) {
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);

  useEffect(() => {
    const loadQuestion = async () => {
      try {
        const [questions, diaries] = await Promise.all([getQuestions(), getDiaries()]);
        const recommended = selectRecommendedQuestion(questions, diaries, 'daily');
        setSelectedQuestion(recommended);
      } catch (e) {
        console.error('Failed to load recommended question:', e);
      }
    };
    loadQuestion();
  }, []);

  const [formData, setFormData] = useState({
    summary: '',
    energy: 5,
    focus: 5,
    mood: 5,
    sleep: 5,
    energy_positive: '',
    energy_negative: '',
    meaningful_moment: '',
    success: '',
    improvement: '',
    tomorrow_insight: '',
    ai_question_answer: '',
  });

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const todayStr = new Date().toLocaleDateString('sv'); // sv locale returns YYYY-MM-DD cleanly in local time
      await saveDiary({
        date: todayStr,
        one_line_thought: formData.summary,
        energy: formData.energy,
        focus: formData.focus,
        mood: formData.mood,
        sleep: formData.sleep,
        energy_positive: formData.energy_positive,
        energy_negative: formData.energy_negative,
        meaningful_moment: formData.meaningful_moment,
        success: formData.success,
        improvement: formData.improvement,
        tomorrow_insight: formData.tomorrow_insight,
        question_id: selectedQuestion?.id || undefined,
        question_answer: formData.ai_question_answer,
      });
      if (onSaveSuccess) {
        onSaveSuccess();
      }
    } catch (err) {
      console.error(err);
      alert('일기를 저장하는 데 실패했어: ' + err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleScoreChange = (name: string, value: number) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Base card style with border removed and using the custom reliable kitsch background classes
  const cardBaseStyle = "rounded-2xl p-6 sticker-shadow mb-6 transition-all border border-transparent";
  const inputStyle = "w-full bg-transparent border-none rounded-xl px-2 py-2 text-sm text-on-background placeholder-on-surface-variant/40 focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all";
  
  // Horizontal Layout styles
  const rowStyle = "flex flex-col md:flex-row md:items-start gap-4";
  const labelColStyle = "w-full md:w-1/4 md:pr-4 md:border-r border-outline-variant/10 font-bold text-on-surface text-base block self-center md:self-start py-1";
  const inputColStyle = "w-full md:w-3/4 md:pl-4";

  // Double card layout styles (for 1x2 grid cards)
  const doubleCardLabelColStyle = "w-full md:w-1/3 md:pr-3 md:border-r border-outline-variant/10 font-bold text-on-surface text-base block self-center md:self-start py-1";
  const doubleCardInputColStyle = "w-full md:w-2/3 md:pl-3";

  const labelStyle = "font-label-bold text-on-surface text-base block font-bold border-b border-outline-variant/10 pb-2 mb-1";

  // Unified 3 Kitsch Pastel Colors (Lavender, Teal, Lemon)
  const card1Style = `${cardBaseStyle} kitsch-bg-lavender`; 
  const card2Style = `${cardBaseStyle} kitsch-bg-teal`; 
  const card3aStyle = "rounded-2xl p-6 sticker-shadow flex flex-col kitsch-bg-teal"; 
  const card3bStyle = "rounded-2xl p-6 sticker-shadow flex flex-col kitsch-bg-lavender"; 
  const card4Style = `${cardBaseStyle} kitsch-bg-teal`; 
  const card5aStyle = "rounded-2xl p-6 sticker-shadow flex flex-col kitsch-bg-lemon"; 
  const card5bStyle = "rounded-2xl p-6 sticker-shadow flex flex-col kitsch-bg-lavender"; 
  const card6Style = `${cardBaseStyle} kitsch-bg-lavender relative`; 
  const card7Style = `${cardBaseStyle} kitsch-bg-lemon`; 

  return (
    <div className="w-full max-w-[800px] mx-auto px-4 py-8 flex flex-col pb-24 font-gowun-dodum">
      
      {/* 1. 오늘을 한 문장으로 */}
      <div className={card1Style}>
        <div className={rowStyle}>
          <span className={labelColStyle}>오늘을 한 문장으로</span>
          <div className={inputColStyle}>
            <input 
              type="text" 
              name="summary" 
              value={formData.summary} 
              onChange={handleChange} 
              className={inputStyle} 
              placeholder="오늘 하루를 부드럽게 요약해 본다면..." 
            />
          </div>
        </div>
      </div>

      {/* 2. 에너지 / 집중 / 감정 / 수면 슬라이더 */}
      <div className={card2Style}>
        <div className={rowStyle}>
          <span className={labelColStyle}>오늘의 상태 점수</span>
          <div className={inputColStyle}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              {/* 에너지 */}
              <div className="flex flex-col">
                <span className="font-bold text-on-surface text-sm flex items-center gap-1 mb-1">
                  에너지 ({formData.energy})
                </span>
                <input 
                  type="range" 
                  min="1" 
                  max="10" 
                  value={formData.energy} 
                  onChange={(e) => handleScoreChange('energy', parseInt(e.target.value))} 
                  className="kitsch-slider w-full h-1 bg-[#efeeeb] dark:bg-surface-dim rounded-lg appearance-none cursor-pointer accent-[#625981]" 
                />
              </div>

              {/* 집중 */}
              <div className="flex flex-col">
                <span className="font-bold text-on-surface text-sm flex items-center gap-1 mb-1">
                  집중 ({formData.focus})
                </span>
                <input 
                  type="range" 
                  min="1" 
                  max="10" 
                  value={formData.focus} 
                  onChange={(e) => handleScoreChange('focus', parseInt(e.target.value))} 
                  className="kitsch-slider w-full h-1 bg-[#efeeeb] dark:bg-surface-dim rounded-lg appearance-none cursor-pointer accent-[#625981]" 
                />
              </div>

              {/* 감정 */}
              <div className="flex flex-col">
                <span className="font-bold text-on-surface text-sm flex items-center gap-1 mb-1">
                  감정 ({formData.mood})
                </span>
                <input 
                  type="range" 
                  min="1" 
                  max="10" 
                  value={formData.mood} 
                  onChange={(e) => handleScoreChange('mood', parseInt(e.target.value))} 
                  className="kitsch-slider w-full h-1 bg-[#efeeeb] dark:bg-surface-dim rounded-lg appearance-none cursor-pointer accent-[#625981]" 
                />
              </div>

              {/* 수면 */}
              <div className="flex flex-col">
                <span className="font-bold text-on-surface text-sm flex items-center gap-1 mb-1">
                  수면 ({formData.sleep})
                </span>
                <input 
                  type="range" 
                  min="1" 
                  max="10" 
                  value={formData.sleep} 
                  onChange={(e) => handleScoreChange('sleep', parseInt(e.target.value))} 
                  className="kitsch-slider w-full h-1 bg-[#efeeeb] dark:bg-surface-dim rounded-lg appearance-none cursor-pointer accent-[#625981]" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. 에너지를 준 것 / 에너지를 빼앗은 것 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className={card3aStyle}>
          <label className="block flex-1 flex flex-col">
            <span className={labelStyle}>에너지를 준 것</span>
            <textarea 
              name="energy_positive" 
              value={formData.energy_positive} 
              onChange={handleChange} 
              className={`${inputStyle} flex-1 min-h-[90px] resize-none mt-2`} 
              placeholder="무엇이 당신에게 활력을 주었나요?" 
            />
          </label>
        </div>

        <div className={card3bStyle}>
          <label className="block flex-1 flex flex-col">
            <span className={labelStyle}>에너지를 빼앗은 것</span>
            <textarea 
              name="energy_negative" 
              value={formData.energy_negative} 
              onChange={handleChange} 
              className={`${inputStyle} flex-1 min-h-[90px] resize-none mt-2`} 
              placeholder="무엇이 당신을 지치게 했나요?" 
            />
          </label>
        </div>
      </div>

      {/* 4. 가장 의미 있었던 순간 */}
      <div className={card4Style}>
        <div className={rowStyle}>
          <span className={labelColStyle}>
            가장 의미 있었던 순간
          </span>
          <div className={inputColStyle}>
            <textarea 
              name="meaningful_moment" 
              value={formData.meaningful_moment} 
              onChange={handleChange} 
              className={`${inputStyle} min-h-[90px]`} 
              placeholder="기억하고 싶은 소중한 순간을 적어보세요." 
            />
          </div>
        </div>
      </div>

      {/* 5. 잘한 것 / 잘 안된 것 (개선점) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className={card5aStyle}>
          <div className="flex flex-col md:flex-row md:items-start gap-3 flex-1">
            <span className={doubleCardLabelColStyle}>잘한 것</span>
            <div className={doubleCardInputColStyle + " flex-1 flex"}>
              <textarea 
                name="success" 
                value={formData.success} 
                onChange={handleChange} 
                className={`${inputStyle} flex-1 min-h-[90px] resize-none`} 
                placeholder="스스로 칭찬해주고 싶은 점은?" 
              />
            </div>
          </div>
        </div>

        <div className={card5bStyle}>
          <div className="flex flex-col md:flex-row md:items-start gap-3 flex-1">
            <div className={doubleCardLabelColStyle + " flex flex-col"}>
              <span>잘 안된 것</span>
              <span className="text-xs text-on-surface-variant font-normal mt-1">(개선점)</span>
            </div>
            <div className={doubleCardInputColStyle + " flex-1 flex"}>
              <textarea 
                name="improvement" 
                value={formData.improvement} 
                onChange={handleChange} 
                className={`${inputStyle} flex-1 min-h-[90px] resize-none`} 
                placeholder="아쉬웠던 부분과 내일은 어떻게 다르게 해볼까요?" 
              />
            </div>
          </div>
        </div>
      </div>

      {/* 6. 오늘의 통찰 */}
      <div className={card6Style}>
        <div className={rowStyle}>
          <span className={labelColStyle}>오늘의 통찰</span>
          <div className={inputColStyle}>
            <textarea 
              name="tomorrow_insight" 
              value={formData.tomorrow_insight} 
              onChange={handleChange} 
              className={`${inputStyle} min-h-[90px]`} 
              placeholder="오늘의 경험을 통해 얻은 깨달음은?" 
            />
          </div>
        </div>
      </div>

      {/* 7. 오늘의 질문 */}
      <div className={card7Style}>
        <div className={rowStyle}>
          <span className={labelColStyle}>오늘의 질문</span>
          <div className={inputColStyle + " flex flex-col gap-2"}>
            <p className="text-on-surface-variant font-bold text-sm leading-relaxed">
              {selectedQuestion ? `"${selectedQuestion.content}"` : '"오늘 당신이 자신을 위해 한 가장 친절한 일은 무엇인가요?"'}
            </p>
            <textarea 
              name="ai_question_answer" 
              value={formData.ai_question_answer} 
              onChange={handleChange} 
              className={`${inputStyle} min-h-[90px]`} 
              placeholder="답변을 입력해보세요..." 
            />
          </div>
        </div>
      </div>

      {/* 8. 저장 버튼 */}
      <div className="flex justify-center">
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="bg-[#625981] hover:bg-[#4a4168] text-white rounded-full px-8 py-3.5 font-bold tracking-widest uppercase flex items-center gap-2 sticker-shadow transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="material-symbols-outlined text-[20px]">
            {isSaving ? 'pending' : 'save'}
          </span>
          {isSaving ? '저장 중...' : '일기 저장하기'}
        </button>
      </div>
    </div>
  );
}
