import React from "react";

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

export interface SlideProps {
  slideNum: number;
  total: number;
}

function SlideBase({
  children,
  slideNum,
  total,
  bg = "#FFFFFF",
}: SlideProps & { children: React.ReactNode; bg?: string }) {
  return (
    <div
      style={{
        width: 1280,
        height: 720,
        background: bg,
        fontFamily: "'Inter', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top accent line */}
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
      {/* Slide number */}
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
      {children}
    </div>
  );
}

// ── Slide 1: Cover ───────────────────────────────────────────────────────────
export function Slide1({ slideNum, total }: SlideProps) {
  return (
    <SlideBase slideNum={slideNum} total={total} bg="#FAFBFC">
      {/* Background decoration */}
      <div
        style={{
          position: "absolute",
          right: -120,
          top: -80,
          width: 620,
          height: 620,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, #EFF6FF 0%, rgba(239,246,255,0) 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ display: "flex", height: "100%" }}>
        {/* Left content */}
        <div
          style={{
            flex: 1,
            padding: "72px 0 64px 80px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: C.blueLight,
              color: C.blue,
              padding: "6px 14px",
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 600,
              marginBottom: 28,
              width: "fit-content",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: C.blue,
                display: "inline-block",
              }}
            />
            Концепция продукта
          </div>

          <h1
            style={{
              fontSize: 44,
              color: C.text,
              lineHeight: 1.22,
              marginBottom: 22,
              fontWeight: 700,
              maxWidth: 540,
            }}
          >
            ИИ-ассистент для первичного общения с&nbsp;клиентами
          </h1>

          <p
            style={{
              fontSize: 17,
              color: C.textMuted,
              lineHeight: 1.65,
              maxWidth: 480,
              marginBottom: 44,
            }}
          >
            Инструмент для автоматизации первого контакта, снижения нагрузки на
            сотрудников и улучшения клиентского пути
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex" }}>
              {["А", "Б"].map((l, i) => (
                <div
                  key={l}
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    background: i === 0 ? C.blue : C.text,
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 14,
                    fontWeight: 600,
                    border: "2px solid white",
                    marginLeft: i > 0 ? -12 : 0,
                    boxShadow: "0 2px 8px rgba(0,0,0,0.12)",
                  }}
                >
                  {l}
                </div>
              ))}
            </div>
            <span style={{ fontSize: 14, color: C.textMuted }}>
              Концепт для обсуждения с руководством
            </span>
          </div>
        </div>

        {/* Right visual */}
        <div
          style={{
            width: 480,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "60px 60px 60px 0",
          }}
        >
          <CoverChatMockup />
        </div>
      </div>
    </SlideBase>
  );
}

function CoverChatMockup() {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: 20,
        boxShadow: "0 24px 64px rgba(0,0,0,0.14)",
        width: 330,
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "#0F172A",
          padding: "14px 20px",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: C.blue,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.2"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </div>
        <div>
          <div style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>
            Ассистент
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              marginTop: 2,
            }}
          >
            <div
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#22C55E",
              }}
            />
            <span style={{ color: "#94A3B8", fontSize: 10 }}>Онлайн</span>
          </div>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
          {["RU", "UZ", "TJ"].map((l) => (
            <div
              key={l}
              style={{
                background: "rgba(255,255,255,0.12)",
                color: "#94A3B8",
                fontSize: 9,
                padding: "2px 6px",
                borderRadius: 4,
                fontWeight: 600,
              }}
            >
              {l}
            </div>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div
        style={{
          padding: "16px 14px",
          background: "#F8FAFC",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <ChatBubble
          from="client"
          flag="🇷🇺"
          text="Здравствуйте! Нужно оформить СНИЛС, какие документы нужны?"
        />
        <ChatBubble
          from="bot"
          text="Для СНИЛС понадобится только паспорт. Принимаем по адресу: ул. Центральная, 12. Пн–Пт, 9:00–18:00"
        />
        <ChatBubble
          from="client"
          flag="🇺🇿"
          text="Kechirasiz, qaysi hujjatlar kerak?"
        />
        <ChatBubble
          from="bot"
          text="Pasportingizni olib keling — bu yetarli bo'ladi."
        />
        <div
          style={{
            alignSelf: "center",
            background: "#E2E8F0",
            color: "#64748B",
            fontSize: 10,
            padding: "4px 12px",
            borderRadius: 20,
            fontWeight: 500,
          }}
        >
          → Передано сотруднику
        </div>
      </div>
    </div>
  );
}

function ChatBubble({
  from,
  text,
  flag,
}: {
  from: "client" | "bot";
  text: string;
  flag?: string;
}) {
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
          maxWidth: "82%",
          background: isClient ? "#fff" : C.blue,
          color: isClient ? C.text : "#fff",
          padding: "8px 12px",
          borderRadius: isClient ? "4px 12px 12px 12px" : "12px 4px 12px 12px",
          fontSize: 11.5,
          lineHeight: 1.5,
          boxShadow: "0 1px 4px rgba(0,0,0,0.08)",
        }}
      >
        {flag && <span style={{ marginRight: 4 }}>{flag}</span>}
        {text}
      </div>
    </div>
  );
}

// ── Slide 2: Context ─────────────────────────────────────────────────────────
export function Slide2({ slideNum, total }: SlideProps) {
  const cards = [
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
      title: "Активные цифровые каналы",
      text: "Судя по существующим каналам, бизнес уже принимает обращения через Telegram и Instagram — поток входящих сообщений есть.",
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
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
      title: "Много типовых вопросов",
      text: "Значительная часть первого контакта может состоять из повторяющихся вопросов: о документах, услугах, адресах и режиме работы.",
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
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      title: "Языковой барьер",
      text: "Часть клиентов общается не на русском языке, что может затруднять первый контакт и замедлять работу сотрудников.",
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
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      title: "Навигация по 3 филиалам",
      text: "Клиентам нужна помощь в выборе подходящего центра. Разные услуги — в разных локациях.",
    },
  ];

  return (
    <SlideBase slideNum={slideNum} total={total} bg="#FAFBFC">
      <div
        style={{
          padding: "52px 80px 48px",
          height: "100%",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <SlideTag label="Контекст" />
        <h2
          style={{
            fontSize: 38,
            color: C.text,
            marginBottom: 8,
            fontWeight: 700,
          }}
        >
          Почему это может быть актуально
        </h2>
        <p
          style={{
            fontSize: 15,
            color: C.textMuted,
            marginBottom: 36,
            lineHeight: 1.6,
          }}
        >
          Наблюдения на основе публично видимых каналов коммуникации бизнеса
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 20,
            flex: 1,
          }}
        >
          {cards.map((card, i) => (
            <div
              key={i}
              style={{
                background: "#fff",
                borderRadius: 16,
                padding: "28px 28px 24px",
                border: `1px solid ${C.border}`,
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: C.blueLight,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {card.icon}
              </div>
              <div>
                <div
                  style={{
                    fontSize: 15,
                    color: C.text,
                    fontWeight: 600,
                    marginBottom: 6,
                  }}
                >
                  {card.title}
                </div>
                <div
                  style={{
                    fontSize: 13.5,
                    color: C.textMuted,
                    lineHeight: 1.6,
                  }}
                >
                  {card.text}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 24,
            padding: "12px 20px",
            background: "#FFFBEB",
            borderRadius: 10,
            border: "1px solid #FDE68A",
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
            stroke="#D97706"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span style={{ fontSize: 13, color: "#92400E" }}>
            Это наблюдения, а не утверждения. Точная картина прояснится в
            разговоре с командой.
          </span>
        </div>
      </div>
    </SlideBase>
  );
}

// ── Slide 3: Product ─────────────────────────────────────────────────────────
export function Slide3({ slideNum, total }: SlideProps) {
  const features = [
    "Настраивается под услуги, адреса, документы и сценарии конкретного бизнеса",
    "Отвечает на типовые вопросы без участия сотрудника",
    "Помогает клиенту понять следующий шаг",
    "Переводит сложное обращение на живого сотрудника",
    "Использует ИИ как внутренний инструмент — без акцента на «магии AI»",
  ];

  const flow = [
    { icon: "📱", label: "Каналы клиента", sub: "Telegram, Instagram, сайт" },
    {
      icon: "🤖",
      label: "Ассистент",
      sub: "Принимает и анализирует",
      highlight: true,
    },
    { icon: "📚", label: "База знаний", sub: "Услуги, адреса, правила" },
    { icon: "💬", label: "Ответ", sub: "На языке клиента" },
    { icon: "👤", label: "Сотрудник", sub: "Для нестандартных кейсов" },
  ];

  return (
    <SlideBase slideNum={slideNum} total={total}>
      <div
        style={{
          padding: "52px 80px 48px",
          height: "100%",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <SlideTag label="Продукт" />
        <h2
          style={{
            fontSize: 38,
            color: C.text,
            marginBottom: 8,
            fontWeight: 700,
          }}
        >
          Что мы предлагаем
        </h2>
        <p
          style={{
            fontSize: 15,
            color: C.textMuted,
            marginBottom: 32,
            lineHeight: 1.6,
            maxWidth: 600,
          }}
        >
          Автоматизированный ассистент для первичного общения с клиентами —
          точечное решение для сервисного центра, а не универсальная платформа
        </p>

        {/* Flow diagram */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 0,
            background: C.bgAlt,
            borderRadius: 16,
            padding: "20px 28px",
            marginBottom: 32,
            border: `1px solid ${C.border}`,
          }}
        >
          {flow.map((item, i) => (
            <React.Fragment key={i}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                  flex: 1,
                  padding: "12px 8px",
                  background: item.highlight ? C.blue : "transparent",
                  borderRadius: item.highlight ? 12 : 0,
                  boxShadow: item.highlight
                    ? "0 4px 16px rgba(37,99,235,0.3)"
                    : "none",
                }}
              >
                <div style={{ fontSize: 24 }}>{item.icon}</div>
                <div
                  style={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    textAlign: "center",
                    color: item.highlight ? "#fff" : C.text,
                  }}
                >
                  {item.label}
                </div>
                <div
                  style={{
                    fontSize: 10.5,
                    color: item.highlight
                      ? "rgba(255,255,255,0.8)"
                      : C.textMuted,
                    textAlign: "center",
                    lineHeight: 1.4,
                  }}
                >
                  {item.sub}
                </div>
              </div>
              {i < flow.length - 1 && (
                <div
                  style={{
                    color: C.textLight,
                    fontSize: 18,
                    padding: "0 4px",
                    flexShrink: 0,
                  }}
                >
                  →
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Features */}
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}
        >
          {features.map((f, i) => (
            <div
              key={i}
              style={{ display: "flex", alignItems: "flex-start", gap: 10 }}
            >
              <div
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  background: C.blueLight,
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
                  stroke={C.blue}
                  strokeWidth="2"
                >
                  <polyline points="2,6 5,9 10,3" />
                </svg>
              </div>
              <span
                style={{ fontSize: 13.5, color: C.textMuted, lineHeight: 1.55 }}
              >
                {f}
              </span>
            </div>
          ))}
        </div>
      </div>
    </SlideBase>
  );
}

// ── Slide 4: How it works ────────────────────────────────────────────────────
export function Slide4({ slideNum, total }: SlideProps) {
  const steps = [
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
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
      title: "Клиент пишет",
      text: "В Telegram, Instagram, на сайт или в любой подключённый мессенджер",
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
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      title: "Определяет язык и тему",
      text: "Система автоматически распознаёт язык и классифицирует запрос",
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
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <path d="M9 9h6M9 12h6M9 15h4" />
        </svg>
      ),
      title: "Отвечает на типовой вопрос",
      text: "Ассистент формирует ответ на основе базы знаний о бизнесе",
    },
    {
      num: "04",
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
      title: "Подсказывает шаг",
      text: "Адрес, документы, услугу, филиал — что нужно клиенту дальше",
    },
    {
      num: "05",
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
      title: "Передаёт сотруднику",
      text: "Если вопрос нестандартный — ассистент передаёт обращение живому сотруднику",
      alt: true,
    },
  ];

  return (
    <SlideBase slideNum={slideNum} total={total} bg="#FAFBFC">
      <div
        style={{
          padding: "52px 80px 48px",
          height: "100%",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <SlideTag label="Механика" />
        <h2
          style={{
            fontSize: 38,
            color: C.text,
            marginBottom: 36,
            fontWeight: 700,
          }}
        >
          Как это работает
        </h2>

        <div
          style={{ display: "flex", gap: 12, flex: 1, alignItems: "stretch" }}
        >
          {steps.map((step, i) => (
            <React.Fragment key={i}>
              <div
                style={{
                  flex: 1,
                  background: "#fff",
                  borderRadius: 16,
                  padding: "24px 20px",
                  border: `1px solid ${step.alt ? "#D1FAE5" : C.border}`,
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
                      background: step.alt ? C.greenLight : C.blueLight,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {step.icon}
                  </div>
                  <span
                    style={{
                      fontSize: 22,
                      fontWeight: 700,
                      color: step.alt ? "#D1FAE5" : C.blueMed,
                      lineHeight: 1,
                    }}
                  >
                    {step.num}
                  </span>
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: C.text,
                      marginBottom: 8,
                      lineHeight: 1.3,
                    }}
                  >
                    {step.title}
                  </div>
                  <div
                    style={{
                      fontSize: 12.5,
                      color: C.textMuted,
                      lineHeight: 1.6,
                    }}
                  >
                    {step.text}
                  </div>
                </div>
              </div>
              {i < steps.length - 1 && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    color: C.textLight,
                    fontSize: 20,
                    flexShrink: 0,
                    alignSelf: "center",
                  }}
                >
                  →
                </div>
              )}
            </React.Fragment>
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
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span style={{ fontSize: 13, color: C.blueDark }}>
            Весь процесс происходит внутри привычного мессенджера клиента — без
            приложений и регистраций
          </span>
        </div>
      </div>
    </SlideBase>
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
