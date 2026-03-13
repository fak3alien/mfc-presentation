import { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Slide1, Slide2, Slide3, Slide4 } from "./components/slides/Slides1to4";
import { Slide5, Slide7, Slide8 } from "./components/slides/Slides5to8";
import { Slide9, Slide12 } from "./components/slides/Slides9to12";
import "../styles/fonts.css";
import { MobileContext } from "./components/MobileContext";

const SLIDES = [
  Slide1,
  Slide2,
  Slide3,
  Slide4,
  Slide5,
  // Slide6,
  Slide7,
  Slide8,
  Slide9,
  // Slide10,
  // Slide11,
  Slide12,
];
const TOTAL = SLIDES.length;

const SLIDE_TITLES = [
  "Обложка",
  "Контекст",
  "Продукт",
  "Как работает",
  "Ценность",
  "Сценарии",
  "Мультиязычность",
  "Гибридная модель",
  "Аналитика",
  "MVP",
  "Почему сейчас",
  "Следующий шаг",
];

const SWIPE_THRESHOLD = 50;
const TAP_MOVE_TOLERANCE = 10;
const TAP_TIME_MS = 300;

export default function App() {
  const [current, setCurrent] = useState(0);
  const [scale, setScale] = useState(1);
  const [animKey, setAnimKey] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [hintExiting, setHintExiting] = useState(false);

  const touchRef = useRef<{ x: number; y: number; t: number } | null>(null);

  useEffect(() => {
    const update = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) {
        setScale(1);
      } else {
        const sx = window.innerWidth / 1280;
        const sy = window.innerHeight / 720;
        setScale(Math.min(sx, sy));
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (isMobile) setShowHint(true);
  }, [isMobile]);

  const dismissHint = useCallback(() => {
    setHintExiting(true);
    setTimeout(() => setShowHint(false), 350);
  }, []);

  useEffect(() => {
    if (!showHint || !isMobile) return;
    const t = setTimeout(dismissHint, 4500);
    return () => clearTimeout(t);
  }, [showHint, isMobile, dismissHint]);

  const goTo = useCallback((idx: number) => {
    setCurrent(idx);
    setAnimKey((k) => k + 1);
  }, []);

  const prev = useCallback(() => {
    if (current > 0) goTo(current - 1);
  }, [current, goTo]);
  const next = useCallback(() => {
    if (current < TOTAL - 1) goTo(current + 1);
  }, [current, goTo]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") prev();
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prev, next]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchRef.current = { x: touch.clientX, y: touch.clientY, t: Date.now() };
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (!touchRef.current) return;
      const touch = e.changedTouches[0];
      if (!touch) return;
      const dx = touch.clientX - touchRef.current.x;
      const dy = touch.clientY - touchRef.current.y;
      const dt = Date.now() - touchRef.current.t;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);

      if (absDx > SWIPE_THRESHOLD && absDx > absDy * 1.2) {
        if (dx < 0) next();
        else prev();
      } else if (absDx < TAP_MOVE_TOLERANCE && absDy < TAP_MOVE_TOLERANCE && dt < TAP_TIME_MS) {
        const tapX = touch.clientX;
        const w = window.innerWidth;
        if (tapX < w * 0.3) prev();
        else if (tapX > w * 0.7) next();
      }

      touchRef.current = null;
    },
    [prev, next],
  );

  const CurrentSlide = SLIDES[current];
  const isLastSlide = current === TOTAL - 1;

  return (
    <MobileContext.Provider value={isMobile}>
      {/* First-load hint overlay — mobile only */}
      {isMobile && showHint && (
        <div
          role="button"
          tabIndex={0}
          onClick={dismissHint}
          onKeyDown={(e) => e.key === "Enter" && dismissHint()}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 200,
            background: "rgba(15,23,42,0.4)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
            animation: "hintFadeIn 0.4s ease-out",
            opacity: hintExiting ? 0 : 1,
            transition: hintExiting ? "opacity 0.35s ease-out" : "none",
            pointerEvents: hintExiting ? "none" : "auto",
          }}
        >
          <style>{`
            @keyframes hintFadeIn {
              from { opacity: 0; }
              to { opacity: 1; }
            }
          `}</style>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 20,
              marginBottom: 16,
            }}
          >
            <span style={{ fontSize: 32, color: "#fff", opacity: 0.9 }}>←</span>
            <span style={{ fontSize: 32, color: "#fff", opacity: 0.9 }}>→</span>
          </div>
          <p
            style={{
              fontSize: 16,
              color: "#fff",
              lineHeight: 1.5,
              margin: 0,
              fontWeight: 500,
              textAlign: "center",
            }}
          >
            Свайп влево или вправо для переключения слайдов
          </p>
          <p
            style={{
              fontSize: 14,
              color: "rgba(255,255,255,0.75)",
              marginTop: 8,
              marginBottom: 24,
              textAlign: "center",
            }}
          >
            Или нажмите по краям экрана
          </p>
          <button
            type="button"
            style={{
              padding: "12px 28px",
              fontSize: 15,
              fontWeight: 600,
              color: "#0F172A",
              background: "#fff",
              border: "none",
              borderRadius: 12,
              cursor: "pointer",
            }}
          >
            Далее
          </button>
        </div>
      )}

      <div
        onTouchStart={isMobile ? handleTouchStart : undefined}
        onTouchEnd={isMobile ? handleTouchEnd : undefined}
        style={{
          width: "100vw",
          height: isMobile ? "100dvh" : "100vh",
          background: "#0F172A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          position: "relative",
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {/* Animated slide */}
        <div
          style={{
            width: isMobile ? "100%" : 1280,
            height: isMobile ? "100%" : 720,
            transform: isMobile ? "none" : `scale(${scale})`,
            transformOrigin: "center center",
            position: "absolute",
          }}
        >
          <div
            key={animKey}
            style={{
              width: "100%",
              height: "100%",
              animation: "slideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <style>{`
              @keyframes slideIn {
                from { opacity: 0; transform: ${isMobile ? "translateX(10px)" : "translateY(10px) scale(0.98)"}; }
                to { opacity: 1; transform: ${isMobile ? "translateX(0)" : "translateY(0) scale(1)"}; }
              }
            `}</style>
            <CurrentSlide slideNum={current + 1} total={TOTAL} />
          </div>
        </div>

        {/* Left arrow — desktop only */}
        {!isMobile && (
          <button
            type="button"
            onClick={prev}
            disabled={current === 0}
            aria-label="Previous slide"
            style={{
              position: "fixed",
              left: 0,
              top: 0,
              bottom: 0,
              width: 80,
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              paddingLeft: 12,
              background: "transparent",
              border: "none",
              cursor: current === 0 ? "default" : "pointer",
              zIndex: 100,
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => {
              if (current > 0)
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(255,255,255,0.06)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "transparent";
            }}
          >
            <span
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                background:
                  current === 0 ? "rgba(15,23,42,0.4)" : "rgba(15,23,42,0.78)",
                border: "1px solid rgba(15,23,42,0.25)",
                boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backdropFilter: "blur(10px)",
                transition: "background 0.2s, transform 0.15s",
              }}
            >
              <ChevronLeft
                size={26}
                strokeWidth={2.5}
                color={current === 0 ? "rgba(255,255,255,0.4)" : "#fff"}
              />
            </span>
          </button>
        )}

        {/* Right arrow — desktop only */}
        {!isMobile && (
          <button
            type="button"
            onClick={next}
            disabled={isLastSlide}
            aria-label="Next slide"
            style={{
              position: "fixed",
              right: 0,
              top: 0,
              bottom: 0,
              width: 80,
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              paddingRight: 12,
              background: "transparent",
              border: "none",
              cursor: isLastSlide ? "default" : "pointer",
              zIndex: 100,
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => {
              if (!isLastSlide)
                (e.currentTarget as HTMLButtonElement).style.background =
                  "rgba(255,255,255,0.06)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.background =
                "transparent";
            }}
          >
            <span
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                background: isLastSlide
                  ? "rgba(15,23,42,0.4)"
                  : "rgba(15,23,42,0.78)",
                border: "1px solid rgba(15,23,42,0.25)",
                boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backdropFilter: "blur(10px)",
                transition: "background 0.2s, transform 0.15s",
              }}
            >
              <ChevronRight
                size={26}
                strokeWidth={2.5}
                color={isLastSlide ? "rgba(255,255,255,0.4)" : "#fff"}
              />
            </span>
          </button>
        )}

        {/* Instagram-style top progress bar for mobile */}
        {isMobile && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              padding: "8px 12px 20px",
              display: "flex",
              gap: 3,
              zIndex: 100,
              background: "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, transparent 100%)",
              pointerEvents: "none",
            }}
          >
            {SLIDES.map((_, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  height: 2.5,
                  background: i <= current ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.3)",
                  borderRadius: 2,
                  transition: "background 0.3s",
                }}
              />
            ))}
          </div>
        )}

        {/* Bottom navigation bar — desktop only */}
        {!isMobile && (
          <div
            style={{
              position: "fixed",
              bottom: 20,
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              alignItems: "center",
              gap: 16,
              background: "rgba(15,23,42,0.85)",
              backdropFilter: "blur(12px)",
              padding: "10px 20px",
              borderRadius: 40,
              border: "1px solid rgba(255,255,255,0.08)",
              zIndex: 100,
            }}
          >
            <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  title={SLIDE_TITLES[i]}
                  style={{
                    width: i === current ? 20 : 6,
                    height: 6,
                    borderRadius: 3,
                    background: i === current ? "#2563EB" : "rgba(255,255,255,0.2)",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
                    flexShrink: 0,
                  }}
                />
              ))}
            </div>

            <div
              style={{ width: 1, height: 18, background: "rgba(255,255,255,0.1)" }}
            />

            <span
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,0.5)",
                fontFamily: "'Inter', sans-serif",
                minWidth: 40,
              }}
            >
              {current + 1} / {TOTAL}
            </span>

            <div
              style={{ width: 1, height: 18, background: "rgba(255,255,255,0.1)" }}
            />

            <span
              style={{
                fontSize: 12,
                color: "rgba(255,255,255,0.6)",
                fontFamily: "'Inter', sans-serif",
                maxWidth: 160,
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {SLIDE_TITLES[current]}
            </span>

            <div
              style={{ width: 1, height: 18, background: "rgba(255,255,255,0.1)" }}
            />

            <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
              {["←", "→"].map((k) => (
                <div
                  key={k}
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 5,
                    background: "rgba(255,255,255,0.08)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    color: "rgba(255,255,255,0.4)",
                  }}
                >
                  {k}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </MobileContext.Provider>
  );
}
