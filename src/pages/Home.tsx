import { useState, useEffect } from 'react';
import { getDiaries, Diary } from '../features/reflection/api/diaryApi';

interface HomeProps {
  onNavigate: (tab: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  const [diaries, setDiaries] = useState<Diary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDiaries = async () => {
      try {
        const data = await getDiaries();
        setDiaries(data);
      } catch (err) {
        console.error('Failed to load diaries:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDiaries();
  }, []);

  const mostRecentDiary = diaries.length > 0 ? diaries[0] : null;

  return (
    <main className="w-full max-w-[1440px] mx-auto px-margin-mobile md:px-margin-desktop py-lg font-gowun-dodum">
      
      {/* Header Section - Reverted to English as requested */}
      <section className="mb-lg flex flex-col md:flex-row justify-between items-start md:items-end gap-md">
        <div>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-background mb-base">“오늘의 생각”</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">A gentle space to collect and connect.</p>
        </div>
        <button 
          onClick={() => onNavigate('reflection')}
          className="bg-primary-container/95 text-on-primary-container font-label-bold text-label-bold px-6 py-2 flex items-center gap-sm kitsch-rotation-1 kitsch-masking-tape hover:scale-[1.03] hover:bg-primary hover:text-on-primary transition-all duration-150 shadow-none border-none"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          오늘의 일기 쓰기
        </button>
      </section>

      {/* Wavy Divider */}
      <div className="wavy-divider w-full mb-lg"></div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        
        {/* Focus Card (Large) - Today's Summary (2-Column layout) */}
        <div className="col-span-1 md:col-span-8 bg-surface-container-lowest rounded-xl p-md sticker-shadow flex flex-col md:flex-row gap-6 relative overflow-hidden group border border-outline-variant/30 dark:bg-surface-container-highest">
          <div className="absolute top-2 right-1/2 translate-x-1/2 w-8 h-2 bg-secondary-container/50 rounded-full blur-[1px]"></div>
          
          {/* Left Column: 1/3 width Polaroid Photo */}
          <div className="w-full md:w-1/3 flex items-center justify-center py-4 md:py-2">
            <div className="w-44 h-56 bg-white dark:bg-surface-container p-2 rounded-sm shadow-md border border-outline-variant/30 kitsch-rotation-1 flex flex-col items-center justify-start relative group/polaroid">
              {/* Washi Tape overlay */}
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-5 bg-secondary-fixed/50 kitsch-masking-tape rotate-12"></div>
              {/* Photo Area - Aesthetic plant photo */}
              <img 
                src="/plant_aesthetic.png" 
                alt="Plant" 
                className="w-full h-36 object-cover rounded-sm"
              />
              {/* Blank Polaroid Bottom Margin */}
              <div className="w-full flex-1 min-h-[24px]"></div>
            </div>
          </div>

          {/* Right Column: 2/3 width Content */}
          <div className="w-full md:w-2/3 flex flex-col justify-between z-10">
            {mostRecentDiary ? (
              <>
                <div>
                  {/* Tags & Action Button */}
                  <div className="flex justify-between items-center mb-md mt-sm">
                    <div className="flex gap-sm">
                      <span className="bg-secondary-fixed/90 text-on-secondary-fixed px-4 py-1.5 font-label-bold text-label-bold text-xs kitsch-rotation-1 kitsch-masking-tape">오늘의 일기</span>
                      <span className="bg-tertiary-fixed/90 text-on-tertiary-fixed px-4 py-1.5 font-label-bold text-label-bold text-xs kitsch-rotation-2 kitsch-masking-tape">
                        감정 {mostRecentDiary.mood ?? 5}점
                      </span>
                    </div>
                    <button className="text-on-surface-variant hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">more_horiz</span>
                    </button>
                  </div>

                  {/* Diary Text (with highlighter) */}
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mt-4">
                    {mostRecentDiary.meaningful_moment || mostRecentDiary.one_line_thought || '기록된 일기 내용이 없습니다.'}
                    {mostRecentDiary.tomorrow_insight && (
                      <>
                        <br />
                        <span className="kitsch-highlighter">{mostRecentDiary.tomorrow_insight}</span>
                      </>
                    )}
                  </p>
                </div>
                
                {/* Stamp Detail - Cute scrapbooking stamp with actual date */}
                <div className="flex justify-end mt-4">
                  <div className="border border-red-500/25 text-red-500/30 dark:border-red-400/20 dark:text-red-400/25 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest border-dashed kitsch-rotation-2 select-none pointer-events-none">
                    Approved {mostRecentDiary.date.substring(5)}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div>
                  {/* Tags & Action Button */}
                  <div className="flex justify-between items-center mb-md mt-sm">
                    <div className="flex gap-sm">
                      <span className="bg-secondary-fixed/90 text-on-secondary-fixed px-4 py-1.5 font-label-bold text-label-bold text-xs kitsch-rotation-1 kitsch-masking-tape">오늘의 일기</span>
                      <span className="bg-tertiary-fixed/90 text-on-tertiary-fixed px-4 py-1.5 font-label-bold text-label-bold text-xs kitsch-rotation-2 kitsch-masking-tape">감정 8점</span>
                    </div>
                    <button className="text-on-surface-variant hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">more_horiz</span>
                    </button>
                  </div>

                  {/* Diary Text (with highlighter) */}
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mt-4">
                    오늘 친구와 깊은 고민을 나누었다. 내 속마음을 편하게 털어놓으니 한결 가벼워진 기분이다. <br className="hidden md:inline" />
                    <span className="kitsch-highlighter">내 성과나 능력이 조금 부족하다고 해서 내 존재 가치가 사라지는 것은 아니다.</span> 내일은 좀 더 따뜻하게 나를 대해주자.
                  </p>
                </div>
                
                {/* Stamp Detail - Default Date */}
                <div className="flex justify-end mt-4">
                  <div className="border border-red-500/25 text-red-500/30 dark:border-red-400/20 dark:text-red-400/25 rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest border-dashed kitsch-rotation-2 select-none pointer-events-none">
                    Approved 06.28
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Galaxy of Thoughts (Visualization Thumbnail) */}
        <div className="col-span-1 md:col-span-4 bg-primary-fixed/30 rounded-xl p-md sticker-shadow flex flex-col items-center justify-center border border-primary-fixed relative overflow-hidden group min-h-[300px]">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\' opacity=\'0.1\'/%3E%3C/svg%3E')] mix-blend-overlay"></div>
          <div className="relative w-full h-full flex flex-col items-center justify-center opacity-70">
             <span className="material-symbols-outlined text-[64px] text-primary dark:text-primary-fixed-dim mb-2">bubble_chart</span>
             <p className="font-body-md text-primary dark:text-primary-fixed-dim font-bold">생각 은하수</p>
             <p className="text-xs text-on-surface-variant mt-1 text-center">내 머릿속 키워드 연결망</p>
          </div>
          <div className="absolute bg-surface-container-lowest/80 backdrop-blur-sm px-4 py-2 rounded-full border border-surface-variant shadow-sm z-10 flex items-center gap-xs cursor-pointer hover:bg-surface-container-lowest transition-colors dark:bg-surface-container/90">
            <span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim text-[16px]">bubble_chart</span>
            <span className="font-label-bold text-label-bold text-primary dark:text-primary-fixed-dim">생각 연결망 탐색</span>
          </div>
        </div>

        {/* Recent Notes List */}
        <div className="col-span-1 md:col-span-6 bg-surface-container-low dark:bg-surface-container rounded-xl p-md sticker-shadow border border-outline-variant/20 flex flex-col">
          <h3 className="font-headline-md text-headline-md text-on-background mb-md flex items-center gap-sm">
            <span className="material-symbols-outlined text-tertiary">edit_note</span>
            최근 작성한 일기
          </h3>
          <div className="flex flex-col gap-sm">
            {loading ? (
              <p className="text-on-surface-variant/60 text-sm text-center py-4">일기를 불러오는 중...</p>
            ) : diaries.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-6 text-center">
                <span className="material-symbols-outlined text-outline/20 text-[48px] mb-2">edit_document</span>
                <p className="text-on-surface-variant/60 text-sm">아직 작성한 일기가 없어.</p>
                <p className="text-on-surface-variant/40 text-xs mt-1">오늘의 마음을 먼저 기록해볼래?</p>
              </div>
            ) : (
              diaries.slice(0, 3).map((diary) => (
                <div key={diary.id} className="bg-surface-container-lowest p-sm rounded-lg border border-surface-variant shadow-sm flex items-start gap-sm hover:border-primary-fixed transition-colors cursor-pointer dark:bg-surface-container-low">
                  <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="material-symbols-outlined text-on-secondary-container text-[16px]">draw</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-0.5">
                      <h4 className="font-label-bold text-label-bold text-on-background truncate max-w-[70%]">
                        {diary.one_line_thought || `${diary.date}의 일기`}
                      </h4>
                      <span className="text-[10px] text-on-surface-variant/60 font-bold">{diary.date}</span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant text-sm line-clamp-1">
                      {diary.tomorrow_insight || diary.energy_positive || '기록된 내용이 없습니다.'}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Daily Inspiration (Small Image Card) */}
        <div className="col-span-1 md:col-span-3 bg-surface-container-lowest dark:bg-surface-container-highest rounded-xl p-2 sticker-shadow border border-outline-variant/30 flex flex-col kitsch-rotation-2">
          <img 
            src="/bicycle_aesthetic.png" 
            alt="Bicycle" 
            className="w-full aspect-square object-cover rounded-lg"
          />
        </div>

        {/* Quick Action / Status */}
        <div className="col-span-1 md:col-span-3 bg-secondary-fixed/50 rounded-xl p-md sticker-shadow border border-secondary-fixed flex flex-col justify-center items-center text-center">
          <span className="material-symbols-outlined text-[48px] text-on-secondary-container dark:text-secondary-fixed-dim mb-sm">self_improvement</span>
          <h3 className="font-headline-md text-headline-md text-on-secondary-container dark:text-secondary-fixed-dim mb-xs">마음 돌봄</h3>
          <p className="font-body-md text-body-md text-on-surface-variant mb-md text-sm">잠시 숨을 고르며 마음을 챙겨보세요.</p>
          <button className="bg-surface-container-lowest text-on-secondary-container dark:text-secondary-fixed-dim border border-outline-variant/30 px-4 py-2 rounded-full font-label-bold text-label-bold shadow-sm hover:bg-surface-container-low transition-colors dark:bg-surface-container-low">
            타이머 시작
          </button>
        </div>

      </div>
    </main>
  );
}
