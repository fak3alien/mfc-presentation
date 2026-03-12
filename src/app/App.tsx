import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Slide1, Slide2, Slide3, Slide4 } from './components/slides/Slides1to4';
import { Slide5, Slide6, Slide7, Slide8 } from './components/slides/Slides5to8';
import { Slide9, Slide10, Slide11, Slide12 } from './components/slides/Slides9to12';
import '../styles/fonts.css';

const SLIDES = [Slide1, Slide2, Slide3, Slide4, Slide5, Slide6, Slide7, Slide8, Slide9, Slide10, Slide11, Slide12];
const TOTAL = SLIDES.length;

const SLIDE_TITLES = [
  'Обложка',
  'Контекст',
  'Продукт',
  'Как работает',
  'Ценность',
  'Сценарии',
  'Мультиязычность',
  'Гибридная модель',
  'Аналитика',
  'MVP',
  'Почему сейчас',
  'Следующий шаг',
];

export default function App() {
  const [current, setCurrent] = useState(0);
  const [scale, setScale] = useState(1);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    const update = () => {
      const sx = window.innerWidth / 1280;
      const sy = window.innerHeight / 720;
      setScale(Math.min(sx, sy));
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const goTo = useCallback((idx: number) => {
    setCurrent(idx);
    setAnimKey(k => k + 1);
  }, []);

  const prev = useCallback(() => { if (current > 0) goTo(current - 1); }, [current, goTo]);
  const next = useCallback(() => { if (current < TOTAL - 1) goTo(current + 1); }, [current, goTo]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prev();
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [prev, next]);

  const CurrentSlide = SLIDES[current];
  const isLastSlide = current === TOTAL - 1;

  return (
    <div style={{
      width: '100vw', height: '100vh',
      background: '#0F172A',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', position: 'relative',
      fontFamily: "'Inter', sans-serif",
    }}>
      {/* Animated slide */}
      <div
        style={{
          width: 1280, height: 720,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          position: 'absolute',
        }}
      >
        <div
          key={animKey}
          style={{
            width: '100%', height: '100%',
            animation: 'slideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <style>{`
            @keyframes slideIn {
              from { opacity: 0; transform: translateY(10px) scale(0.98); }
              to { opacity: 1; transform: translateY(0) scale(1); }
            }
          `}</style>
          <CurrentSlide slideNum={current + 1} total={TOTAL} />
        </div>
      </div>

      {/* Prev button */}
      <button
        onClick={prev}
        disabled={current === 0}
        style={{
          position: 'fixed', left: 16, top: '50%', transform: 'translateY(-50%)',
          width: 40, height: 40, borderRadius: '50%',
          background: current === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.12)',
          border: '1px solid rgba(255,255,255,0.1)',
          cursor: current === 0 ? 'not-allowed' : 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(8px)',
          transition: 'background 0.2s',
          zIndex: 100,
        }}
        onMouseEnter={e => { if (current > 0) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.2)'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = current === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.12)'; }}
      >
        <ChevronLeft size={18} color={current === 0 ? 'rgba(255,255,255,0.2)' : '#fff'} />
      </button>

      {/* Next button */}
      <button
        onClick={next}
        disabled={current === TOTAL - 1}
        style={{
          position: 'fixed', right: 16, top: '50%', transform: 'translateY(-50%)',
          width: 40, height: 40, borderRadius: '50%',
          background: isLastSlide ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.12)',
          border: '1px solid rgba(255,255,255,0.1)',
          cursor: isLastSlide ? 'not-allowed' : 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backdropFilter: 'blur(8px)',
          transition: 'background 0.2s',
          zIndex: 100,
        }}
        onMouseEnter={e => { if (!isLastSlide) (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.2)'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = isLastSlide ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.12)'; }}
      >
        <ChevronRight size={18} color={isLastSlide ? 'rgba(255,255,255,0.2)' : '#fff'} />
      </button>

      {/* Bottom navigation bar */}
      <div style={{
        position: 'fixed', bottom: 20, left: '50%', transform: 'translateX(-50%)',
        display: 'flex', alignItems: 'center', gap: 16,
        background: 'rgba(15,23,42,0.85)', backdropFilter: 'blur(12px)',
        padding: '10px 20px', borderRadius: 40,
        border: '1px solid rgba(255,255,255,0.08)',
        zIndex: 100,
      }}>
        {/* Slide dots */}
        <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              title={SLIDE_TITLES[i]}
              style={{
                width: i === current ? 20 : 6,
                height: 6,
                borderRadius: 3,
                background: i === current ? '#2563EB' : 'rgba(255,255,255,0.2)',
                border: 'none', cursor: 'pointer', padding: 0,
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                flexShrink: 0,
              }}
            />
          ))}
        </div>

        <div style={{ width: 1, height: 18, background: 'rgba(255,255,255,0.1)' }} />

        {/* Slide counter */}
        <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontFamily: "'Inter', sans-serif", minWidth: 40 }}>
          {current + 1} / {TOTAL}
        </span>

        <div style={{ width: 1, height: 18, background: 'rgba(255,255,255,0.1)' }} />

        {/* Slide title */}
        <span style={{
          fontSize: 12, color: 'rgba(255,255,255,0.6)',
          fontFamily: "'Inter', sans-serif",
          maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}>
          {SLIDE_TITLES[current]}
        </span>

        <div style={{ width: 1, height: 18, background: 'rgba(255,255,255,0.1)' }} />

        {/* Keyboard hint */}
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
          {['←', '→'].map(k => (
            <div key={k} style={{
              width: 22, height: 22, borderRadius: 5,
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.12)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 11, color: 'rgba(255,255,255,0.4)',
            }}>{k}</div>
          ))}
        </div>
      </div>
    </div>
  );
}