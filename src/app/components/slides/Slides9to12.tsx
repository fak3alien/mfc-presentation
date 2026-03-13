import React, { useRef, useState, useEffect, useCallback } from "react";
import type { SlideProps } from "./Slides1to4";
import { useMobile } from "../MobileContext";

const C = {
  blue: "#2563EB",
  blueDark: "#1E40AF",
  blueLight: "#EFF6FF",
  blueMed: "#DBEAFE",
  text: "#0F172A",
  textMuted: "#64748B",
  textLight: "#94A3B8",
  bg: "#FFFFFF",
  bgAlt: "#F8FAFC",
  border: "#E2E8F0",
  green: "#059669",
  greenLight: "#ECFDF5",
};

function SlideBase({
  children,
  slideNum,
  total,
  bg = "#FFFFFF",
}: SlideProps & { children: React.ReactNode; bg?: string }) {
  const isMobile = useMobile();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showFade, setShowFade] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !isMobile) { setShowFade(false); return; }
    const check = () => {
      const canScroll = el.scrollHeight > el.clientHeight;
      const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 8;
      setShowFade(canScroll && !atBottom);
    };
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isMobile]);

  const handleScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 8;
    setShowFade(!atBottom);
  }, []);

  return (
    <div
      style={{
        width: isMobile ? "100%" : 1280,
        height: isMobile ? "100%" : 720,
        background: bg,
        fontFamily: "'Inter', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {!isMobile && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: "linear-gradient(90deg, #2563EB 0%, #38BDF8 100%)",
          }}
        />
      )}
      {!isMobile && (
        <div
          style={{
            position: "absolute",
            top: 24,
            right: 40,
            fontSize: 12,
            color: C.textLight,
            fontWeight: 500,
            letterSpacing: "0.05em",
          }}
        >
          {String(slideNum).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>
      )}
      <div
        ref={isMobile ? scrollRef : undefined}
        onScroll={isMobile ? handleScroll : undefined}
        style={{
          height: "100%",
          overflowY: isMobile ? "auto" : "visible",
          overflowX: "hidden",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {children}
      </div>
      {isMobile && (
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 100,
            background: `linear-gradient(to bottom, transparent 0%, transparent 30%, rgba(0,0,0,0.32) 90%, ${bg} 100%)`,
            pointerEvents: "none",
            opacity: showFade ? 1 : 0,
            transition: "opacity 0.3s ease",
          }}
        />
      )}
    </div>
  );
}

function SlideTag({ label }: { label: string }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        fontSize: 11,
        fontWeight: 600,
        color: C.blue,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        marginBottom: 8,
      }}
    >
      {label}
    </div>
  );
}

// ── Slide 9: Analytics ────────────────────────────────────────────────────────
export function Slide9({ slideNum, total }: SlideProps) {
  const isMobile = useMobile();
  const bars = [
    { label: "Документы / услуги", value: 78, color: C.blue },
    { label: "Адреса и навигация", value: 61, color: "#0EA5E9" },
    { label: "СНИЛС / Госуслуги", value: 52, color: "#6366F1" },
    { label: "Переводы", value: 38, color: "#8B5CF6" },
    { label: "Банковские карты", value: 27, color: "#A78BFA" },
  ];

  const metrics = [
    {
      value: "84%",
      label: "Типовых вопросов решено автоматически",
      color: C.blue,
    },
    { value: "3 сек", label: "Среднее время первого ответа", color: "#059669" },
    { value: "16%", label: "Обращений передано сотрудникам", color: "#D97706" },
    { value: "3 яз.", label: "Языков обращений за неделю", color: "#6366F1" },
  ];

  return (
    <SlideBase slideNum={slideNum} total={total} bg="#FAFBFC">
      <div
        style={{
          padding: isMobile ? "28px 24px 48px" : "52px 80px 48px",
          height: "100%",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <SlideTag label="Аналитика" />
        <h2
          style={{
            fontSize: isMobile ? 26 : 38,
            color: C.text,
            marginBottom: 14,
            fontWeight: 700,
          }}
        >
          Дополнительная управленческая польза
        </h2>

        <p
          style={{
            fontSize: isMobile ? 15 : 15,
            color: C.textMuted,
            lineHeight: 1.6,
            marginBottom: isMobile ? 20 : 16,
            maxWidth: 640,
          }}
        >
          Мы также можем предоставить дополнительную статистику, которая поможет вам лучше понять, как работает ваш бизнес.
        </p>

        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          {/* Metric cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr 1fr" : "repeat(4, 1fr)",
              gap: 12,
              marginBottom: 12,
            }}
          >
            {metrics.map((m, i) => (
              <div
                key={i}
                style={{
                  background: "#fff",
                  borderRadius: 14,
                  padding: isMobile ? "14px 16px" : "18px 20px",
                  border: `1px solid ${C.border}`,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                }}
              >
                <div
                  style={{
                    fontSize: isMobile ? 24 : 26,
                    fontWeight: 700,
                    color: m.color,
                    marginBottom: 6,
                  }}
                >
                  {m.value}
                </div>
                <div
                  style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.5 }}
                >
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
              gap: 12,
              flex: 1,
            }}
          >
            {/* Bar chart */}
            <div
              style={{
                background: "#fff",
                borderRadius: 16,
                padding: isMobile ? "16px" : "22px 24px",
                border: `1px solid ${C.border}`,
              }}
            >
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: C.text,
                  marginBottom: 18,
                }}
              >
                Топ тем обращений
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {bars.map((bar, i) => (
                  <div key={i}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: 5,
                      }}
                    >
                      <span style={{ fontSize: 11.5, color: C.textMuted }}>
                        {bar.label}
                      </span>
                      <span
                        style={{ fontSize: 11.5, color: C.text, fontWeight: 600 }}
                      >
                        {bar.value}%
                      </span>
                    </div>
                    <div
                      style={{
                        background: "#F1F5F9",
                        borderRadius: 6,
                        height: 8,
                      }}
                    >
                      <div
                        style={{
                          width: `${bar.value}%`,
                          height: "100%",
                          background: bar.color,
                          borderRadius: 6,
                          transition: "width 0.5s",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right column */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {/* Language breakdown */}
              <div
                style={{
                  background: "#fff",
                  borderRadius: 16,
                  padding: isMobile ? "16px" : "20px 24px",
                  border: `1px solid ${C.border}`,
                  flex: 1,
                }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: C.text,
                    marginBottom: 16,
                  }}
                >
                  Язык обращений
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                  <DonutChart />
                  <div
                    style={{ display: "flex", flexDirection: "column", gap: 10 }}
                  >
                    {[
                      { lang: "Русский", pct: 52, color: C.blue },
                      { lang: "Узбекский", pct: 34, color: "#0EA5E9" },
                      { lang: "Таджикский", pct: 14, color: "#6366F1" },
                    ].map((l, i) => (
                      <div
                        key={i}
                        style={{ display: "flex", alignItems: "center", gap: 8 }}
                      >
                        <div
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: "50%",
                            background: l.color,
                          }}
                        />
                        <span style={{ fontSize: 12, color: C.textMuted }}>
                          {l.lang}
                        </span>
                        <span
                          style={{
                            fontSize: 12,
                            fontWeight: 600,
                            color: C.text,
                            marginLeft: "auto",
                          }}
                        >
                          {l.pct}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Branch stats */}
              <div
                style={{
                  background: "#fff",
                  borderRadius: 16,
                  padding: isMobile ? "16px" : "20px 24px",
                  border: `1px solid ${C.border}`,
                }}
              >
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: C.text,
                    marginBottom: 14,
                  }}
                >
                  Запросы по филиалам
                </div>
                <div
                  style={{ display: "flex", flexDirection: "column", gap: 10 }}
                >
                  {[
                    { name: "Центральная, 12", count: 142, pct: 58 },
                    { name: "Северная, 44", count: 78, pct: 32 },
                    { name: "Южная, 7", count: 24, pct: 10 },
                  ].map((b, i) => (
                    <div
                      key={i}
                      style={{ display: "flex", alignItems: "center", gap: 12 }}
                    >
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 8,
                          background: C.blueLight,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <span
                          style={{ fontSize: 10, color: C.blue, fontWeight: 700 }}
                        >
                          {i + 1}
                        </span>
                      </div>
                      <span style={{ fontSize: 12, color: C.textMuted, flex: 1 }}>
                        {b.name}
                      </span>
                      <span
                        style={{ fontSize: 12, fontWeight: 600, color: C.text }}
                      >
                        {b.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideBase>
  );
}

function DonutChart() {
  const segments = [
    { pct: 52, color: "#2563EB" },
    { pct: 34, color: "#0EA5E9" },
    { pct: 14, color: "#6366F1" },
  ];
  let offset = 0;
  const r = 30;
  const circ = 2 * Math.PI * r;

  return (
    <svg width="80" height="80" viewBox="0 0 80 80">
      <circle
        cx="40"
        cy="40"
        r={r}
        fill="none"
        stroke="#F1F5F9"
        strokeWidth="10"
      />
      {segments.map((seg, i) => {
        const len = (seg.pct / 100) * circ;
        const el = (
          <circle
            key={i}
            cx="40"
            cy="40"
            r={r}
            fill="none"
            stroke={seg.color}
            strokeWidth="10"
            strokeDasharray={`${len} ${circ - len}`}
            strokeDashoffset={-offset}
            transform="rotate(-90 40 40)"
          />
        );
        offset += len;
        return el;
      })}
    </svg>
  );
}

// ── Slide 10: MVP ─────────────────────────────────────────────────────────────
export function Slide10({ slideNum, total }: SlideProps) {
  const isMobile = useMobile();
  const items = [
    {
      num: "01",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke={C.blue}
          strokeWidth="2"
        >
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      ),
      title: "Один основной канал",
      text: "Telegram как стартовая точка — понятный инструмент и для клиентов, и для команды",
      badge: "Этап 1",
    },
    {
      num: "02",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke={C.blue}
          strokeWidth="2"
        >
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        </svg>
      ),
      title: "База знаний",
      text: "Услуги, адреса, документы, режим работы — всё, что нужно клиенту для первого шага",
      badge: "Этап 1",
    },
    {
      num: "03",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke={C.blue}
          strokeWidth="2"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      title: "Ответы на 2–3 языках",
      text: "Русский, узбекский, таджикский — основные языки клиентской базы",
      badge: "Этап 1",
    },
    {
      num: "04",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#059669"
          strokeWidth="2"
        >
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      ),
      title: "Передача сотруднику",
      text: "Логика переключения: если ассистент не знает ответа — немедленная передача",
      badge: "Этап 1",
    },
    {
      num: "05",
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#D97706"
          strokeWidth="2"
        >
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
      title: "Базовая статистика",
      text: "Темы обращений, языки, частота — для понимания, что работает",
      badge: "Этап 2",
      alt: true,
    },
  ];

  return (
    <SlideBase slideNum={slideNum} total={total} bg="#FAFBFC">
      <div
        style={{
          padding: isMobile ? "28px 24px 48px" : "52px 80px 48px",
          height: "100%",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <SlideTag label="MVP" />
        <h2
          style={{
            fontSize: isMobile ? 26 : 38,
            color: C.text,
            marginBottom: 8,
            fontWeight: 700,
          }}
        >
          Как может выглядеть первый этап
        </h2>
        <p
          style={{
            fontSize: isMobile ? 14 : 15,
            color: C.textMuted,
            marginBottom: isMobile ? 20 : 32,
            lineHeight: 1.6,
          }}
        >
          Небольшая команда — реалистичный объём работы. Старт на ограниченном
          канале, оценка результата.
        </p>

        <div style={{ flex: 1, paddingBottom: isMobile ? 48 : 0 }}>
          <div
            style={{ display: "flex", gap: 14, flexDirection: isMobile ? "column" : "row", alignItems: "stretch" }}
          >
            {items.map((item, i) => (
              <div
                key={i}
                style={{
                  flex: isMobile ? "none" : 1,
                  background: "#fff",
                  borderRadius: 16,
                  padding: isMobile ? "16px" : "22px 18px",
                  border: `1px solid ${item.alt ? "#FDE68A" : C.border}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 12,
                      background: item.alt ? "#FFFBEB" : C.blueLight,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div
                    style={{
                      padding: "3px 8px",
                      borderRadius: 20,
                      background: item.alt ? "#FFFBEB" : C.blueLight,
                      color: item.alt ? "#92400E" : C.blue,
                      fontSize: 10,
                      fontWeight: 600,
                    }}
                  >
                    {item.badge}
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 13.5,
                      fontWeight: 600,
                      color: C.text,
                      marginBottom: 8,
                      lineHeight: 1.35,
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{ fontSize: 12, color: C.textMuted, lineHeight: 1.6 }}
                  >
                    {item.text}
                  </div>
                </div>
                <div style={{ marginTop: "auto" }}>
                  <span
                    style={{ fontSize: 20, fontWeight: 700, color: C.border }}
                  >
                    {item.num}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 20,
              padding: "12px 20px",
              background: C.greenLight,
              borderRadius: 10,
              border: "1px solid #A7F3D0",
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#059669"
              strokeWidth="2"
              style={{ flexShrink: 0 }}
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span style={{ fontSize: isMobile ? 12 : 13, color: "#065F46", lineHeight: 1.4 }}>
              Цель пилота — не масштаб, а проверка гипотезы: помогает ли ассистент
              сократить рутинные обращения
            </span>
          </div>
        </div>
      </div>
    </SlideBase>
  );
}

// ── Slide 11: Why Now ─────────────────────────────────────────────────────────
export function Slide11({ slideNum, total }: SlideProps) {
  const isMobile = useMobile();
  const reasons = [
    {
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke={C.blue}
          strokeWidth="2"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.36 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.11 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.09a16 16 0 0 0 6 6l.46-.46a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16.92z" />
        </svg>
      ),
      title: "Бизнес уже в цифровых каналах",
      text: "Telegram и Instagram уже используются. Ассистент — это не новый канал, а слой поверх существующих.",
    },
    {
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke={C.blue}
          strokeWidth="2"
        >
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      ),
      title: "Объём поддаётся автоматизации",
      text: "Если часть обращений действительно типовые, их можно делегировать без потери качества.",
    },
    {
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke={C.blue}
          strokeWidth="2"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <path d="M9 9h6M9 12h6M9 15h4" />
        </svg>
      ),
      title: "ИИ как прикладной инструмент",
      text: "Мы не предлагаем «революцию» — просто полезный инструмент с конкретными сценариями применения.",
    },
    {
      icon: (
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke={C.blue}
          strokeWidth="2"
        >
          <polyline points="9 11 12 14 22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      ),
      title: "Минимальное вмешательство",
      text: "Запуск не требует перестройки процессов. Достаточно структурировать то, что уже знают сотрудники.",
    },
  ];

  return (
    <SlideBase slideNum={slideNum} total={total}>
      <div
        style={{
          padding: isMobile ? "28px 24px 48px" : "52px 80px 48px",
          height: "100%",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <SlideTag label="Момент" />
        <h2
          style={{
            fontSize: isMobile ? 26 : 38,
            color: C.text,
            marginBottom: 8,
            fontWeight: 700,
          }}
        >
          Почему такой инструмент может быть востребован сейчас
        </h2>
        <p
          style={{
            fontSize: isMobile ? 14 : 15,
            color: C.textMuted,
            marginBottom: isMobile ? 24 : 36,
            lineHeight: 1.6,
          }}
        >
          Не потому что «AI — это тренд». А потому что условия для этого уже
          есть.
        </p>

        <div style={{ flex: 1, paddingBottom: isMobile ? 48 : 0 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
              gap: isMobile ? 12 : 20,
            }}
          >
            {reasons.map((r, i) => (
              <div
                key={i}
                style={{
                  background: C.bgAlt,
                  borderRadius: 16,
                  padding: isMobile ? "20px" : "28px 28px",
                  border: `1px solid ${C.border}`,
                  display: "flex",
                  gap: 18,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: 14,
                    background: C.blueLight,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {r.icon}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      color: C.text,
                      marginBottom: 8,
                      lineHeight: 1.3,
                    }}
                  >
                    {r.title}
                  </div>
                  <div
                    style={{
                      fontSize: 13.5,
                      color: C.textMuted,
                      lineHeight: 1.65,
                    }}
                  >
                    {r.text}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 24,
              padding: "12px 20px",
              background: C.blueLight,
              borderRadius: 10,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke={C.blue}
              strokeWidth="2"
              style={{ flexShrink: 0 }}
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span style={{ fontSize: isMobile ? 12 : 13, color: C.blueDark, lineHeight: 1.4 }}>
              Прагматичный взгляд: не «заменить людей», а «сделать первый контакт
              лучше»
            </span>
          </div>
        </div>
      </div>
    </SlideBase>
  );
}

// ── Slide 12: Closing ─────────────────────────────────────────────────────────
export function Slide12({ slideNum, total }: SlideProps) {
  const isMobile = useMobile();
  const steps = [
    { icon: "🖥️", text: "Показать визуальный прототип взаимодействия" },
    { icon: "📋", text: "Собрать основные сценарии и типовые вопросы" },
    { icon: "🚀", text: "Запустить пилот на ограниченном канале" },
    { icon: "📊", text: "Оценить практический эффект и принять решение" },
  ];

  return (
    <SlideBase slideNum={slideNum} total={total} bg="#0F172A">
      {/* Background decoration */}
      <div
        style={{
          position: "absolute",
          right: isMobile ? -100 : -200,
          bottom: isMobile ? -100 : -200,
          width: isMobile ? 300 : 600,
          height: isMobile ? 300 : 600,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: isMobile ? -50 : -100,
          top: isMobile ? -50 : -100,
          width: isMobile ? 200 : 400,
          height: isMobile ? 200 : 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)",
        }}
      />

      {!isMobile && (
        <div
          style={{
            position: "absolute",
            top: 24,
            right: 40,
            fontSize: 12,
            color: "rgba(255,255,255,0.3)",
            fontWeight: 500,
            letterSpacing: "0.05em",
          }}
        >
          {String(slideNum).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>
      )}

      <div
        style={{
          padding: isMobile ? "28px 24px 48px" : "64px 80px",
          height: "100%",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            fontSize: 11,
            fontWeight: 600,
            color: "#38BDF8",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: isMobile ? 12 : 16,
          }}
        >
          Следующий шаг
        </div>

        <h2
          style={{
            fontSize: isMobile ? 26 : 38,
            color: "#fff",
            marginBottom: isMobile ? 16 : 16,
            fontWeight: 700,
            lineHeight: 1.25,
          }}
        >
          Что можно сделать дальше
        </h2>

        <div style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: isMobile ? "space-between" : "flex-start",
          minHeight: 0,
        }}>
          <div
            style={{
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              gap: isMobile ? 12 : 56,
              alignItems: isMobile ? "stretch" : "flex-start",
              paddingTop: isMobile ? 0 : 8,
            }}
          >
            {/* Left: steps */}
            <div
              style={{
                flex: isMobile ? "none" : 1,
                display: "flex",
                flexDirection: "column",
                gap: isMobile ? 10 : 16,
              }}
            >
              {steps.map((step, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: isMobile ? 14 : 16,
                    padding: isMobile ? "14px 16px" : "18px 24px",
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: isMobile ? 12 : 14,
                    border: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  <div
                    style={{
                      width: isMobile ? 42 : 44,
                      height: isMobile ? 42 : 44,
                      borderRadius: 12,
                      flexShrink: 0,
                      background: "rgba(37,99,235,0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: isMobile ? 18 : 20,
                    }}
                  >
                    {step.icon}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      flex: 1,
                    }}
                  >
                    <span
                      style={{
                        fontSize: isMobile ? 12 : 13,
                        fontWeight: 600,
                        color: "rgba(255,255,255,0.4)",
                        minWidth: 20,
                      }}
                    >
                      0{i + 1}
                    </span>
                    <span
                      style={{
                        fontSize: isMobile ? 14 : 14,
                        color: "rgba(255,255,255,0.85)",
                        lineHeight: 1.4,
                      }}
                    >
                      {step.text}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: quote */}
            <div
              style={{
                width: isMobile ? "100%" : 380,
                padding: isMobile ? "20px 24px" : "32px 36px",
                background: "rgba(37,99,235,0.15)",
                borderRadius: isMobile ? 16 : 20,
                border: "1px solid rgba(37,99,235,0.3)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignSelf: "stretch",
                boxSizing: "border-box",
              }}
            >
              <div
                style={{
                  fontSize: isMobile ? 36 : 48,
                  color: "#2563EB",
                  lineHeight: 1,
                  marginBottom: isMobile ? 10 : 16,
                }}
              >
                ‟
              </div>
              <p
                style={{
                  fontSize: isMobile ? 15 : 17,
                  color: "rgba(255,255,255,0.85)",
                  lineHeight: 1.6,
                  fontStyle: "italic",
                  marginBottom: isMobile ? 14 : 20,
                }}
              >
                Когда тысячи людей каждый день обращаются с одними и теми же вопросами, выигрывает тот, кто отвечает быстро, точно и на языке клиента.
              </p>
              <div
                style={{
                  height: 2,
                  width: 40,
                  background: C.blue,
                  borderRadius: 2,
                }}
              />
            </div>
          </div>

          {/* Bottom line */}
          <div
            style={{
              marginTop: isMobile ? "auto" : 28,
              paddingTop: isMobile ? 20 : 24,
              borderTop: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: "#22C55E",
                }}
              />
              <span style={{ fontSize: isMobile ? 13 : 13, color: "rgba(255,255,255,0.4)" }}>
                Готовы обсудить детали и показать прототип
              </span>
            </div>
          </div>
        </div>
      </div>
    </SlideBase>
  );
}
