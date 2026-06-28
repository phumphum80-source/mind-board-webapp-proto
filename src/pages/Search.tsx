import { useState, useEffect } from 'react';
import { getDiaries, Diary } from '../features/reflection/api/diaryApi';
import { getThemes, searchDiaries, Theme } from '../features/reflection/api/searchApi';

// Mock files in TXTBrain mapped to themes
const txtBrainMaterials: { [key: string]: string[] } = {
  "자기계발 / 학습": ["학습 효율성 극대화 가이드.pdf", "React & TypeScript 실무 입문.epub", "생산적인 생각 정리법.docx"],
  "인간관계 / 소통": ["비폭력 대화 및 심리 코칭.pdf", "팀워크와 커뮤니케이션 기술.docx", "관계 심리학.epub"],
  "번아웃 / 멘탈 관리": ["현대인의 마음챙김과 명상 가이드.pdf", "스트레스 관리 및 회복 탄력성.pdf", "내 마음 돌봄 워크북.pdf"],
  "신체 건강 / 운동": ["기초 근력 및 피트니스 가이드.pdf", "지속 가능한 건강한 식단표.xlsx", "매일 15분 스트레칭.pdf"],
  "일상의 소소한 행복": ["소확행 - 일상의 인문학.pdf", "커피와 여유의 미학.epub", "나를 위한 맛집 탐방기.docx"]
};

export default function Search() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Diary[]>([]);
  const [themes, setThemes] = useState<Theme[]>([]);
  const [keywords, setKeywords] = useState<{ word: string; count: number }[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [selectedDiary, setSelectedDiary] = useState<Diary | null>(null);
  const [associatedMaterials, setAssociatedMaterials] = useState<string[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const allDiaries = await getDiaries();
      setSearchResults(allDiaries);

      // Extract keywords
      const extracted = extractKeywords(allDiaries);
      setKeywords(extracted);

      // Load themes
      const allThemes = await getThemes();
      setThemes(allThemes);
    } catch (e) {
      console.error('Failed to load search data:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    try {
      const results = await searchDiaries(query);
      setSearchResults(results);
    } catch (e) {
      console.error(e);
    }
  };

  const handleKeywordClick = (word: string) => {
    const newQuery = searchQuery === word ? '' : word;
    handleSearch(newQuery);
  };

  const handleThemeClick = (themeName: string) => {
    let searchKeyword = "";
    if (themeName.includes("학습")) searchKeyword = "공부";
    else if (themeName.includes("소통")) searchKeyword = "친구";
    else if (themeName.includes("번아웃")) searchKeyword = "스트레스";
    else if (themeName.includes("운동")) searchKeyword = "운동";
    else if (themeName.includes("행복")) searchKeyword = "행복";
    
    if (searchKeyword) {
      handleSearch(searchKeyword);
    }
  };

  const handleOpenMaterials = (diary: Diary) => {
    setSelectedDiary(diary);
    
    // Determine associated theme based on text match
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

    let matchedTheme = "자기계발 / 학습"; // Default
    const themeRules = [
      { name: "자기계발 / 학습", keywords: ["공부", "배움", "개발", "프로그래밍", "코딩", "독서", "강의", "연습"] },
      { name: "인간관계 / 소통", keywords: ["친구", "대화", "가족", "동료", "소통", "사람", "이야기", "연인"] },
      { name: "번아웃 / 멘탈 관리", keywords: ["힘들", "피곤", "지침", "스트레스", "우울", "쉬고 싶", "고민", "걱정"] },
      { name: "신체 건강 / 운동", keywords: ["운동", "헬스", "산책", "달리기", "러닝", "건강", "식단", "요가", "수영"] },
      { name: "일상의 소소한 행복", keywords: ["커피", "카페", "맛집", "영화", "여행", "휴식", "행복", "맛있는"] }
    ];

    for (const rule of themeRules) {
      if (rule.keywords.some(kw => combinedText.includes(kw))) {
        matchedTheme = rule.name;
        break;
      }
    }

    setAssociatedMaterials(txtBrainMaterials[matchedTheme] || ["마음 정리 및 생각 도구.pdf"]);
    setIsModalOpen(true);
  };

  // Live client-side keyword extraction
  const extractKeywords = (diariesList: Diary[]) => {
    const text = diariesList.map(d => (
      (d.one_line_thought || '') + ' ' +
      (d.energy_positive || '') + ' ' +
      (d.energy_negative || '') + ' ' +
      (d.meaningful_moment || '') + ' ' +
      (d.success || '') + ' ' +
      (d.improvement || '') + ' ' +
      (d.tomorrow_insight || '') + ' ' +
      (d.question_answer || '')
    ).replace(/[^\w\sㄱ-힣]/g, ' ')).join(' ');
    
    const words = text.split(/\s+/);
    const stopWords = new Set([
      '오늘', '내일', '어제', '그리고', '하지만', '너무', '정말', '진짜', 
      '매우', '하루', '생각', '사람', '우리', '나의', '내가', '나는', 
      '에서', '으로', '하고', '했다', '있다', '하는', '은', '는', '이', 
      '가', '을', '를', '에', '의', '과', '와', '로', '고', '도', '거', 
      '것', '때', '나', '저', '너', '그'
    ]);
    
    const counts: { [key: string]: number } = {};
    words.forEach(w => {
      const trimmed = w.trim();
      if (trimmed.length > 1 && !stopWords.has(trimmed)) {
        counts[trimmed] = (counts[trimmed] || 0) + 1;
      }
    });
    
    return Object.entries(counts)
      .map(([word, count]) => ({ word, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 15);
  };

  const getMatchSnippet = (diary: Diary, query: string) => {
    if (!query.trim()) return null;
    const q = query.toLowerCase();

    const fields = [
      { label: "오늘을 한 문장으로", value: diary.one_line_thought },
      { label: "에너지를 준 것", value: diary.energy_positive },
      { label: "에너지를 빼앗은 것", value: diary.energy_negative },
      { label: "의미 있었던 순간", value: diary.meaningful_moment },
      { label: "잘한 것", value: diary.success },
      { label: "잘 안된 것", value: diary.improvement },
      { label: "내일을 위한 통찰", value: diary.tomorrow_insight },
      { label: "질문 답변", value: diary.question_answer },
    ];

    for (const f of fields) {
      if (f.value && f.value.toLowerCase().includes(q)) {
        return { field: f.label, text: f.value };
      }
    }

    return null;
  };

  const cardStyle = "rounded-2xl p-6 sticker-shadow mb-6 border border-transparent";

  return (
    <div className="w-full max-w-[1200px] mx-auto px-margin-mobile md:px-margin-desktop py-lg font-gowun-dodum">
      
      {/* GNB style title */}
      <section className="mb-lg">
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background mb-base">“생각 찾기 및 은하수”</h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">과거의 나를 찾고 내 삶의 성찰을 연결합니다.</p>
      </section>

      {/* Wavy Divider */}
      <div className="wavy-divider w-full mb-lg"></div>

      {loading ? (
        <p className="text-center text-on-surface-variant/60 py-12">데이터를 분석하는 중...</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Search Input & Results (col-span-7) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            
            {/* Search Input Card */}
            <div className="bg-white/80 dark:bg-surface-container-low/80 p-4 rounded-2xl border border-outline-variant/30 sticker-shadow flex items-center gap-3">
              <span className="material-symbols-outlined text-on-surface-variant/50">search</span>
              <input 
                type="text"
                placeholder="일기 키워드를 검색해 봐... (예: 공부, 친구, 스트레스)"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="bg-transparent border-none w-full text-base font-medium text-on-background placeholder-on-surface-variant/40 focus:outline-none"
              />
              {searchQuery && (
                <button onClick={() => handleSearch('')} className="text-on-surface-variant/40 hover:text-on-surface">
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              )}
            </div>

            {/* Results Header */}
            <div className="flex justify-between items-center px-1">
              <span className="font-bold text-xs text-on-surface-variant/80 tracking-wider">
                검색 결과: {searchResults.length}건
              </span>
            </div>

            {/* Results List */}
            <div className="flex flex-col gap-5 max-h-[700px] overflow-y-auto pr-1">
              {searchResults.length === 0 ? (
                <div className="bg-white/30 dark:bg-surface-container-low/30 border-2 border-dashed border-outline-variant/20 rounded-2xl p-12 text-center">
                  <span className="material-symbols-outlined text-[48px] text-on-surface-variant/30 mb-sm">find_in_page</span>
                  <p className="text-sm font-medium text-on-surface-variant/50">검색된 일기가 없어. 다른 키워드로 검색해 볼래?</p>
                </div>
              ) : (
                searchResults.map((d) => {
                  const snippet = getMatchSnippet(d, searchQuery);
                  return (
                    <div 
                      key={d.id} 
                      className="bg-surface-container-lowest dark:bg-surface-container-highest p-5 rounded-2xl border border-outline-variant/30 sticker-shadow hover:scale-[1.01] transition-transform duration-100 flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-[10px] text-primary dark:text-primary-fixed-dim font-bold tracking-widest bg-primary/10 dark:bg-primary-container px-2.5 py-1 rounded-md kitsch-rotation-1">
                            {d.date}
                          </span>
                          <span className="text-[10px] text-on-surface-variant/50 font-bold">감정 {d.mood ?? 5}점</span>
                        </div>
                        <h4 className="font-bold text-base text-on-background line-clamp-1 mb-2">
                          {d.one_line_thought || '요약이 없는 일지'}
                        </h4>
                        {snippet ? (
                          <div className="bg-primary/5 dark:bg-primary-container/20 p-2.5 rounded-lg border border-primary/10 mt-1">
                            <span className="text-[10px] font-bold text-primary dark:text-primary-fixed-dim bg-primary/10 dark:bg-primary/20 px-2 py-0.5 rounded mr-2">
                              {snippet.field}
                            </span>
                            <span className="text-xs text-on-surface-variant leading-relaxed">
                              {snippet.text}
                            </span>
                          </div>
                        ) : (
                          <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2">
                            {d.meaningful_moment || d.energy_positive || d.energy_negative || '상세 내용이 기록되지 않은 하루입니다.'}
                          </p>
                        )}
                      </div>

                      <div className="flex justify-between items-center border-t border-outline-variant/20 pt-3">
                        <span className="text-[10px] text-on-surface-variant/40 font-bold">
                          {d.tomorrow_insight ? `💡 통찰: ${d.tomorrow_insight}` : ''}
                        </span>
                        <button 
                          onClick={() => handleOpenMaterials(d)}
                          className="bg-[#625981]/15 hover:bg-[#625981]/25 text-[#625981] dark:bg-secondary-fixed dark:text-on-secondary-fixed rounded-full px-3 py-1 font-bold text-[10px] tracking-wider transition-colors flex items-center gap-1 hover:scale-[1.02]"
                        >
                          <span className="material-symbols-outlined text-[12px]">link</span>
                          TXTBrain 관련자료
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

          </div>

          {/* Right Column: Galaxy and Themes (col-span-5) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* 1. 생각 은하수 Card (Dark Galaxy style) */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 relative overflow-hidden sticker-shadow border-2 border-slate-950 min-h-[300px] flex flex-col justify-between kitsch-rotation-1">
              {/* Star Background Mock */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-950 via-slate-900 to-black opacity-90 z-0"></div>
              
              <div className="relative z-10 flex flex-col h-full justify-between flex-1">
                <div className="mb-4">
                  <h3 className="font-bold text-sm tracking-widest text-indigo-200 flex items-center gap-1.5 uppercase">
                    <span className="material-symbols-outlined text-[16px] text-indigo-400">blur_on</span>
                    생각 은하수 (Galaxy)
                  </h3>
                  <p className="text-[10px] text-indigo-300/50 mt-1 leading-normal">
                    자주 쓰인 단어 성단입니다. 단어를 클릭해 바로 검색 필터를 씌워보세요.
                  </p>
                </div>

                {keywords.length === 0 ? (
                  <p className="text-center text-xs text-indigo-300/30 py-12 flex-1 flex items-center justify-center">일기를 작성하면 은하수가 보이기 시작해!</p>
                ) : (
                  <div className="flex flex-wrap gap-2.5 justify-center items-center py-6 flex-1">
                    {keywords.map(({ word, count }) => {
                      // Dynamically size fonts based on count
                      const fontSize = Math.min(22, Math.max(11, 10 + count * 2));
                      const opacity = Math.min(1.0, Math.max(0.4, 0.3 + count * 0.15));
                      const isSelected = searchQuery === word;
                      
                      return (
                        <button
                          key={word}
                          onClick={() => handleKeywordClick(word)}
                          style={{ fontSize: `${fontSize}px`, opacity }}
                          className={`font-bold transition-all px-2.5 py-1 rounded-lg hover:scale-115 hover:opacity-100 ${
                            isSelected 
                              ? 'bg-indigo-500 text-white border border-indigo-400 scale-110 shadow-lg shadow-indigo-500/20' 
                              : 'text-indigo-100 hover:text-indigo-200 hover:bg-white/5'
                          }`}
                        >
                          {word}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>

            {/* 2. 인생 테마 Card (Kitsch Lemon style) */}
            <div className={`${cardStyle} kitsch-bg-lemon relative`}>
              <div className="absolute -top-3 left-10 w-24 h-5 bg-[#caad4a]/30 kitsch-masking-tape rotate-3"></div>
              <h3 className="font-bold text-lg text-on-surface mb-2 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[20px]">psychology</span>
                나의 인생 테마
              </h3>
              <p className="text-[10px] text-on-surface-variant/60 mb-5 leading-normal">
                기록 통계를 토대로 로컬 추출된 라이프 테마 목록이야.
              </p>

              {themes.length === 0 ? (
                <p className="text-center text-xs text-on-surface-variant/50 py-10">일기를 쓰기 시작하면 테마가 차곡차곡 축적돼! 🩹</p>
              ) : (
                <div className="flex flex-col gap-4">
                  {themes.map((t) => (
                    <div 
                      key={t.id} 
                      onClick={() => handleSearch(t.name.split(' / ')[0])}
                      className="bg-white/45 dark:bg-surface-container-low/45 p-3 rounded-xl border border-outline-variant/10 cursor-pointer hover:bg-white/70 transition-colors"
                    >
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-xs font-bold text-on-surface">{t.name}</span>
                        <span className="text-[10px] font-black text-[#caad4a]">
                          신뢰도 {Math.round(t.confidence * 100)}%
                        </span>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="w-full bg-black/5 dark:bg-black/20 rounded-full h-2 overflow-hidden mb-2">
                        <div 
                          className="bg-[#caad4a] h-2 rounded-full transition-all duration-300"
                          style={{ width: `${t.confidence * 100}%` }}
                        ></div>
                      </div>

                      <div className="flex justify-between text-[8px] text-on-surface-variant/40 font-bold">
                        <span>마지막 감지: {t.last_detected}</span>
                        <button 
                          onClick={() => handleThemeClick(t.name)}
                          className="underline hover:text-primary transition-colors cursor-pointer"
                        >
                          관련 일지 보기
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

        </div>
      )}

      {/* TXTBrain Materials Integration Modal */}
      {isModalOpen && selectedDiary && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#fffdf6] dark:bg-surface-container-highest max-w-[450px] w-full p-6 rounded-2xl shadow-2xl border-2 border-outline/10 kitsch-rotation-1 relative overflow-hidden">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#caad4a]/40 kitsch-masking-tape rotate-2"></div>
            
            <div className="flex flex-col items-center mt-4">
              <span className="material-symbols-outlined text-[48px] text-[#625981] mb-2">hub</span>
              <h3 className="font-bold text-base text-on-surface text-center mb-1">TXTBrain 지식 브릿지</h3>
              <p className="text-[10px] text-on-surface-variant/60 text-center mb-5">
                선택한 일기 맥락과 관련된 문서 자료 목록입니다.
              </p>

              <div className="w-full bg-white/60 dark:bg-surface-container-low/60 p-4 rounded-xl border border-outline-variant/10 flex flex-col gap-3 shadow-sm mb-4">
                <div className="border-b border-outline-variant/20 pb-2 mb-1">
                  <span className="text-[10px] text-primary font-bold">일기 요약</span>
                  <p className="text-xs font-bold text-on-surface mt-0.5 truncate">{selectedDiary.one_line_thought}</p>
                </div>

                <div>
                  <span className="text-[10px] text-indigo-500 font-bold mb-1.5 block">TXTBrain 연동 매칭 문서 (3건)</span>
                  <div className="flex flex-col gap-2">
                    {associatedMaterials.map((m, idx) => (
                      <div key={idx} className="flex items-center justify-between bg-white/40 dark:bg-surface-container/40 p-2 rounded-lg text-xs font-medium text-on-surface border border-outline-variant/5">
                        <span className="truncate pr-2">{m}</span>
                        <span className="material-symbols-outlined text-[16px] text-on-surface-variant/40 cursor-pointer hover:text-primary">open_in_new</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end w-full">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="bg-[#625981] hover:bg-[#4a4168] text-white rounded-full px-5 py-2 font-bold text-xs shadow-sm transition-colors"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
