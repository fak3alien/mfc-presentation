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

// ── Slide 5: Core Value ───────────────────────────────────────────────────────
export function Slide5({ slideNum, total }: SlideProps) {
  const isMobile = useMobile();
  const benefits = [
    {
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke={C.blue}
          strokeWidth="2"
        >
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      ),
      title: "Снижение нагрузки",
      text: "Типовые обращения обрабатываются автоматически — сотрудники тратят меньше времени на повторяющиеся вопросы",
    },
    {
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
      title: "Ответы на разных языках",
      text: "Клиент получает ответ на русском, узбекском, таджикском или любом другом языке — ему не нужно искать переводчика",
    },
    {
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
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      title: "Быстрый первый контакт",
      text: "Ассистент отвечает мгновенно, в любое время — клиент не ждёт начала рабочего дня",
    },
    {
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke={C.blue}
          strokeWidth="2"
        >
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      title: "Навигация по филиалам",
      text: "Ассистент помогает выбрать нужный центр и объясняет, как добраться",
    },
    {
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke={C.blue}
          strokeWidth="2"
        >
          <polyline points="9 11 12 14 22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </svg>
      ),
      title: "Стандарт ответов",
      text: "Все типовые ответы формулируются единообразно — клиенты получают согласованную информацию",
    },
    {
      icon: (
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke={C.blue}
          strokeWidth="2"
        >
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
      title: "Статистика обращений",
      text: "Что спрашивают чаще всего, на каком языке, по каким темам — видно в одном месте",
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
        <SlideTag label="Ценность" />
        <h2
          style={{
            fontSize: isMobile ? 26 : 38,
            color: C.text,
            marginBottom: 8,
            fontWeight: 700,
          }}
        >
          Практическая ценность для бизнеса
        </h2>
        <p
          style={{
            fontSize: isMobile ? 15 : 15,
            color: C.textMuted,
            marginBottom: isMobile ? 20 : 32,
            lineHeight: 1.6,
          }}
        >
          Конкретные улучшения, которые может дать такое решение
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
            gap: isMobile ? 14 : 18,
            flex: 1,
            alignContent: "start",
          }}
        >
          {benefits.map((b, i) => (
            <div
              key={i}
              style={{
                background: "#fff",
                borderRadius: 14,
                padding: isMobile ? "18px 20px" : "22px 22px",
                border: `1px solid ${C.border}`,
                display: "flex",
                flexDirection: isMobile ? "row" : "column",
                alignItems: isMobile ? "flex-start" : "stretch",
                gap: 12,
                boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
              }}
            >
              <div
                style={{
                  width: isMobile ? 44 : 44,
                  height: isMobile ? 44 : 44,
                  borderRadius: 12,
                  background: C.blueLight,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {b.icon}
              </div>
              <div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: C.text,
                    marginBottom: 6,
                  }}
                >
                  {b.title}
                </div>
                <div
                  style={{
                    fontSize: 12.5,
                    color: C.textMuted,
                    lineHeight: 1.6,
                  }}
                >
                  {b.text}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideBase>
  );
}

// ── Slide 6: Examples ─────────────────────────────────────────────────────────
export function Slide6({ slideNum, total }: SlideProps) {
  const isMobile = useMobile();
  const examples = [
    {
      emoji: "📄",
      text: "«Какие документы нужны, чтобы оформить пособие/льготу, и можно ли подать онлайн?»",
    },
    {
      emoji: "🗺️",
      text: "«Куда мне ехать: адрес, часы работы, как записаться и что взять с собой?»",
    },
    {
      emoji: "🔍",
      text: "«Какая услуга мне подходит в моей ситуации и какие условия/ограничения?»",
    },
    {
      emoji: "⏱️",
      text: "«Сколько это занимает по времени и какие этапы/статусы у заявки?»",
    },
    {
      emoji: "🏢",
      text: "«В какой филиал лучше обратиться: где быстрее и есть ли нужные специалисты?»",
    },
    {
      emoji: "🧾",
      text: "«Почему пришёл отказ/ошибка в заявлении и что нужно исправить, чтобы подать повторно?»",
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
        <SlideTag label="Сценарии" />
        <h2
          style={{
            fontSize: isMobile ? 26 : 38,
            color: C.text,
            marginBottom: isMobile ? 24 : 36,
            fontWeight: 700,
          }}
        >
          Что ассистент может делать
        </h2>

        <div style={{ flex: 1, paddingBottom: isMobile ? 48 : 0 }}>
          <div style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: isMobile ? 32 : 48, alignItems: isMobile ? "center" : "stretch" }}>
            {/* Left: use cases */}
            <div
              style={{
                flex: isMobile ? "none" : 1,
                width: isMobile ? "100%" : "auto",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              {examples.map((ex, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 14,
                    padding: "14px 18px",
                    background: "#F8FAFC",
                    borderRadius: 12,
                    border: `1px solid ${C.border}`,
                  }}
                >
                  <span style={{ fontSize: 20, flexShrink: 0 }}>{ex.emoji}</span>
                  <span
                    style={{ fontSize: 13.5, color: C.text, lineHeight: 1.55 }}
                  >
                    {ex.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Right: chat mockup */}
            <div
              style={{
                width: isMobile ? "100%" : 300,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ExampleChat />
            </div>
          </div>
        </div>
      </div>
    </SlideBase>
  );
}

function ExampleChat() {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 20,
        boxShadow: "0 16px 48px rgba(0,0,0,0.12)",
        width: 300,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          background: "#0F172A",
          padding: "12px 16px",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#22C55E",
          }}
        />
        <span style={{ color: "#fff", fontSize: 12, fontWeight: 600 }}>
          Ассистент
        </span>
        <span style={{ marginLeft: "auto", color: "#64748B", fontSize: 10 }}>
          🇷🇺 🇺🇿 🇹🇯
        </span>
      </div>
      <div
        style={{
          padding: "14px 12px",
          background: "#F8FAFC",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <MsgBubble
          from="client"
          text="Здравствуйте! Где можно оформить водительское удостоверение?"
        />
        <MsgBubble
          from="bot"
          text="Это оформляется в МФЦ. Для этого вам нужен паспорт и мед. справка. Ближайший к вам центр — ул. Центральная, 12."
        />
        <MsgBubble
          from="client"
          text="Спасибо! А в какое время туда можно прийти?"
        />
        <MsgBubble
          from="bot"
          text="Принимаем пн–пт с 9:00 до 18:00, в субботу до 15:00. Запись не нужна — приходите в любое удобное время 👍"
        />
        <div
          style={{
            textAlign: "center",
            color: "#64748B",
            fontSize: 10,
            padding: "4px 0",
          }}
        >
          Ответ за 3 секунды
        </div>
      </div>
    </div>
  );
}

function MsgBubble({ from, text }: { from: "client" | "bot"; text: string }) {
  const isClient = from === "client";
  return (
    <div
      style={{
        display: "flex",
        justifyContent: isClient ? "flex-start" : "flex-end",
      }}
    >
      <div
        style={{
          maxWidth: "85%",
          background: isClient ? "#fff" : "#2563EB",
          color: isClient ? "#0F172A" : "#fff",
          padding: "8px 11px",
          borderRadius: isClient ? "4px 10px 10px 10px" : "10px 4px 10px 10px",
          fontSize: 11,
          lineHeight: 1.5,
          boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
        }}
      >
        {text}
      </div>
    </div>
  );
}

// ── Slide 7: Multilingual ─────────────────────────────────────────────────────
export function Slide7({ slideNum, total }: SlideProps) {
  const isMobile = useMobile();
  const langs = [
    {
      flag: "🇷🇺",
      code: "RU",
      name: "Русский",
      messages: [
        {
          from: "client" as const,
          text: "Здравствуйте! Мне нужна помощь с оформлением документов.",
        },
        {
          from: "bot" as const,
          text: "Добрый день! Расскажите, что именно вам нужно оформить — помогу разобраться.",
        },
        { from: "client" as const, text: "СНИЛС для нового сотрудника." },
        {
          from: "bot" as const,
          text: "Понял. Нужен только паспорт. Приходите в любой из наших центров.",
        },
      ],
      color: "#2563EB",
    },
    {
      flag: "🇺🇿",
      code: "UZ",
      name: "Узбекский",
      messages: [
        {
          from: "client" as const,
          text: "Salom! Hujjatlar rasmiylashtirish uchun yordam kerak.",
        },
        {
          from: "bot" as const,
          text: "Salom! Nima hujjat kerakligini ayting — yordam beraman.",
        },
        { from: "client" as const, text: "Yangi xodim uchun SNILS." },
        {
          from: "bot" as const,
          text: "Tushundim. Faqat pasport kerak. Istalgan markazimizga keling.",
        },
      ],
      color: "#0EA5E9",
    },
    {
      flag: "🇹🇯",
      code: "TJ",
      name: "Таджикский",
      messages: [
        {
          from: "client" as const,
          text: "Салом! Барои расмикунонии ҳуҷҷатҳо кӯмак лозим аст.",
        },
        {
          from: "bot" as const,
          text: "Салом! Кадом ҳуҷҷатро расмӣ кардан мехоҳед?",
        },
        { from: "client" as const, text: "СНИЛС барои корманди нав." },
        {
          from: "bot" as const,
          text: "Фаҳмидам. Танҳо шиноснома лозим аст. Ба маркази мо биёед.",
        },
      ],
      color: "#8B5CF6",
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
        <SlideTag label="Мультиязычность" />
        <h2
          style={{
            fontSize: isMobile ? 26 : 38,
            color: C.text,
            marginBottom: 8,
            fontWeight: 700,
          }}
        >
          Общение с клиентом на его языке
        </h2>
        <p
          style={{
            fontSize: isMobile ? 15 : 15,
            color: C.textMuted,
            marginBottom: isMobile ? 20 : 28,
            lineHeight: 1.6,
          }}
        >
          Ассистент определяет язык автоматически и отвечает без переключений
        </p>

        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "repeat(3, 1fr)",
              gap: isMobile ? 16 : 20,
              flex: 1,
            }}
          >
            {langs.map((lang) => (
              <div
                key={lang.code}
                style={{
                  background: "#fff",
                  borderRadius: 16,
                  overflow: "hidden",
                  border: `1px solid ${C.border}`,
                  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    padding: "12px 16px",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    borderBottom: `1px solid ${C.border}`,
                    background: "#F8FAFC",
                  }}
                >
                  <span style={{ fontSize: 20 }}>{lang.flag}</span>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.text }}>
                      {lang.name}
                    </div>
                    <div
                      style={{ fontSize: 10, color: lang.color, fontWeight: 600 }}
                    >
                      {lang.code}
                    </div>
                  </div>
                  <div
                    style={{
                      marginLeft: "auto",
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: "#22C55E",
                    }}
                  />
                </div>
                <div
                  style={{
                    padding: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    flex: 1,
                  }}
                >
                  {lang.messages.map((msg, j) => (
                    <div
                      key={j}
                      style={{
                        display: "flex",
                        justifyContent:
                          msg.from === "client" ? "flex-start" : "flex-end",
                      }}
                    >
                      <div
                        style={{
                          maxWidth: "88%",
                          padding: "7px 10px",
                          background:
                            msg.from === "client" ? "#F1F5F9" : lang.color,
                          color: msg.from === "client" ? C.text : "#fff",
                          borderRadius:
                            msg.from === "client"
                              ? "3px 8px 8px 8px"
                              : "8px 3px 8px 8px",
                          fontSize: 10.5,
                          lineHeight: 1.5,
                        }}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 20,
              display: "flex",
              flexDirection: isMobile ? "column" : "row",
              alignItems: isMobile ? "flex-start" : "center",
              gap: isMobile ? 12 : 24,
              padding: isMobile ? "16px 20px" : "12px 20px",
              background: C.blueLight,
              borderRadius: 10,
            }}
          >
            {[
              { label: "Несколько языков", sub: "с первого дня" },
              { label: "Автоопределение", sub: "языка клиента" },
              { label: "Единый стандарт", sub: "ответов для всех" },
            ].map((stat, i) => (
              <React.Fragment key={i}>
                {i > 0 && (
                  <div style={{ width: isMobile ? "100%" : 1, height: isMobile ? 1 : 32, background: C.blueMed }} />
                )}
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  <span style={{ fontSize: 15, fontWeight: 700, color: C.blue }}>
                    {stat.label}
                  </span>
                  <span style={{ fontSize: 12, color: C.textMuted }}>
                    {stat.sub}
                  </span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </SlideBase>
  );
}

// ── Slide 8: Human + AI ───────────────────────────────────────────────────────
export function Slide8({ slideNum, total }: SlideProps) {
  const isMobile = useMobile();
  const aiTasks = [
    "Ответ за секунды — без очереди и ожидания звонка",
    "Один и тот же стандарт ответа на любых языках",
    "«Какие документы? Куда ехать?» — без переключения на оператора",
    "Работает ночью и в выходные, когда сотрудники спят",
    "Снимает 60–70% повторяющихся запросов с сотрудников",
    "Клиент приезжает уже подготовленным, с нужными бумагами",
  ];

  const humanTasks = [
    "Сложный кейс: «у меня нестандартная ситуация»",
    "Нужно лично проверить документы или подтвердить личность",
    "Клиент расстроен, нужен живой разговор и эмпатия",
    "Спор или жалоба — решение принимает человек",
    "Приём на стойке: выдача, приём документов, печать",
    "Вопросы, где ответ зависит от контекста и исключений",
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
        <SlideTag label="Гибридная модель" />
        <h2
          style={{
            fontSize: isMobile ? 26 : 36,
            color: C.text,
            marginBottom: isMobile ? 20 : 32,
            fontWeight: 700,
            maxWidth: 700,
          }}
        >
          Ассистент не заменяет сотрудников — он снимает рутину
        </h2>

        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
              gap: isMobile ? 16 : 24,
              flex: 1,
            }}
          >
            {/* AI side */}
            <div
              style={{
                background: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)",
                borderRadius: 20,
                padding: isMobile ? "20px" : "28px",
                border: `1px solid ${C.blueMed}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: isMobile ? 16 : 24,
                }}
              >
                <div
                  style={{
                    width: isMobile ? 40 : 48,
                    height: isMobile ? 40 : 48,
                    borderRadius: 14,
                    background: C.blue,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <path d="M9 9h6M9 12h6M9 15h4" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: isMobile ? 15 : 16, fontWeight: 700, color: C.text }}>
                    Ассистент обрабатывает
                  </div>
                  <div style={{ fontSize: 12, color: C.textMuted }}>
                    Автоматически, 24/7
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {aiTasks.map((task, i) => (
                  <div
                    key={i}
                    style={{ display: "flex", alignItems: "flex-start", gap: 10 }}
                  >
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        background: C.blue,
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginTop: 1,
                      }}
                    >
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                      >
                        <polyline points="2,6 5,9 10,3" />
                      </svg>
                    </div>
                    <span
                      style={{ fontSize: 13, color: C.text, lineHeight: 1.4 }}
                    >
                      {task}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Human side */}
            <div
              style={{
                background: "linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%)",
                borderRadius: 20,
                padding: isMobile ? "20px" : "28px",
                border: "1px solid #A7F3D0",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginBottom: isMobile ? 16 : 24,
                }}
              >
                <div
                  style={{
                    width: isMobile ? 40 : 48,
                    height: isMobile ? 40 : 48,
                    borderRadius: 14,
                    background: "#059669",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: isMobile ? 15 : 16, fontWeight: 700, color: C.text }}>
                    Сотрудники занимаются
                  </div>
                  <div style={{ fontSize: 12, color: C.textMuted }}>
                    Там, где важен человек
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {humanTasks.map((task, i) => (
                  <div
                    key={i}
                    style={{ display: "flex", alignItems: "flex-start", gap: 10 }}
                  >
                    <div
                      style={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        background: "#059669",
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        marginTop: 1,
                      }}
                    >
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                      >
                        <polyline points="2,6 5,9 10,3" />
                      </svg>
                    </div>
                    <span
                      style={{ fontSize: 13, color: C.text, lineHeight: 1.4 }}
                    >
                      {task}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 20,
              padding: "12px 20px",
              background: "#F8FAFC",
              borderRadius: 10,
              border: `1px solid ${C.border}`,
              textAlign: isMobile ? "left" : "center",
              fontSize: 13.5,
              color: C.textMuted,
            }}
          >
            Человеческое участие сохраняется там, где оно действительно нужно —
            ассистент лишь убирает лишнюю нагрузку
          </div>
        </div>
      </div>
    </SlideBase>
  );
}
