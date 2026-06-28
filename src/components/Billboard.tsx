import { useState, useEffect } from 'react';
import { getDiaries } from '../features/reflection/api/diaryApi';
import { getThemes } from '../features/reflection/api/searchApi';

// Mock healing quotes
const healingQuotes = [
  "오늘도 충분히 잘 해냈어. 내일은 내일의 따뜻함이 기다릴 거야. 🌸",
  "나를 깊이 돌보는 시간이 세상에서 가장 가치 있는 시간이야. 🍀",
  "작은 걸음들이 하나씩 모여, 나라는 멋진 우주를 이루게 돼. 🌱",
  "숨을 크게 들이마시고 내쉬어봐. 넌 존재 자체만으로 충분해. ✨",
  "잘 안된 일은 훌훌 털어버리자. 넌 매일 성장하고 있어. 🩹"
];

export default function Billboard() {
  const [opacity, setOpacity] = useState(0.85);
  const [speed, setSpeed] = useState(15); // animation duration in seconds
  const [type, setType] = useState('insight');
  const [text, setText] = useState('마인드보드 전광판 로딩 중...');

  useEffect(() => {
    // Load config
    const loadConfig = () => {
      const localOpacity = localStorage.getItem('billboard_opacity');
      const localSpeed = localStorage.getItem('billboard_speed');
      const localType = localStorage.getItem('billboard_type');
      
      if (localOpacity) setOpacity(Number(localOpacity));
      if (localSpeed) setSpeed(Number(localSpeed));
      if (localType) setType(localType);
    };

    loadConfig();

    // Listen to localStorage changes in other windows
    window.addEventListener('storage', loadConfig);
    const interval = setInterval(loadConfig, 1000); // Polling backup

    return () => {
      window.removeEventListener('storage', loadConfig);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    updateContent();
  }, [type]);

  const updateContent = async () => {
    try {
      if (type === 'insight') {
        const diaries = await getDiaries();
        if (diaries.length === 0) {
          setText("📝 아직 작성된 일기가 없어. 일기를 쓰고 나만의 일상 텍스트 전광판을 완성해봐! ✨");
          return;
        }
        // Take latest 3 diaries
        const latest = diaries.slice(0, 3);
        const insights = latest.map((d, idx) => {
          return `${idx + 1}. [${d.date}] ${d.one_line_thought || '따뜻한 성찰의 하루'} ${d.tomorrow_insight ? `(💡 통찰: ${d.tomorrow_insight})` : ''}`;
        }).join('   ✦   ');
        setText(`📝 최근 일기 요약: ${insights}`);
      } else if (type === 'theme') {
        const themes = await getThemes();
        if (themes.length === 0) {
          setText("🧬 축적된 인생 테마가 아직 없어. 키워드를 일기에 적어주면 테마 성단이 활성화돼! ✦");
          return;
        }
        const themeList = themes.map(t => `${t.name} (${Math.round(t.confidence * 100)}%)`).join('   ✦   ');
        setText(`🧬 나의 핵심 인생 테마 분포: ${themeList}`);
      } else {
        // quotes
        setText(`🌸 힐링 성찰 명언: ${healingQuotes.join('   ✦   ')}`);
      }
    } catch (e) {
      console.error(e);
      setText("데이터를 동기화하는 중 오류가 발생했어. 🩹");
    }
  };

  return (
    <div 
      data-tauri-drag-region
      style={{ opacity }}
      className="w-full h-full bg-[#fffdf6]/90 dark:bg-slate-900/90 text-on-surface dark:text-slate-100 flex items-center justify-between overflow-hidden border border-outline-variant/20 shadow-md font-gowun-dodum cursor-move select-none p-4"
    >
      {/* Decorative left Kitschy Dot */}
      <div className="flex items-center gap-2 pr-4 border-r border-outline-variant/20 shrink-0 relative" data-tauri-drag-region>
        <span className="w-2.5 h-2.5 rounded-full bg-primary kitsch-rotation-1"></span>
        <span className="text-[10px] font-black tracking-wider uppercase text-on-surface-variant/70">MindBoard</span>
      </div>

      {/* Marquee Wrapper */}
      <div className="flex-1 overflow-hidden relative mx-4 h-6 flex items-center" data-tauri-drag-region>
        <div 
          className="whitespace-nowrap absolute animate-marquee font-bold text-xs"
          style={{ 
            animationDuration: `${speed}s`,
            animationTimingFunction: 'linear',
            animationIterationCount: 'infinite'
          }}
        >
          {text}
        </div>
      </div>

      {/* Drag tip icon */}
      <div className="flex items-center gap-1 pl-3 border-l border-outline-variant/20 text-on-surface-variant/40 shrink-0" data-tauri-drag-region>
        <span className="material-symbols-outlined text-[14px]">drag_indicator</span>
      </div>

      {/* Inline styles for Marquee animation */}
      <style>{`
        @keyframes marquee {
          0% { transform: translate3d(50%, 0, 0); }
          100% { transform: translate3d(-100%, 0, 0); }
        }
        .animate-marquee {
          will-change: transform;
          animation-name: marquee;
        }
      `}</style>
    </div>
  );
}
