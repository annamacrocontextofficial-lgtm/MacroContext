"use client";

import { useEffect, useRef, useState } from "react";

// ─── JSON snippets per card ────────────────────────────────────────────────────

const CARD_DATA = [
  {
    id: "churn",
    icon: "chart",
    headline: "Riduci churn durante volatilità",
    json: `{
  "regime": "HIGH_VOLATILITY",
  "confidence": 0.87,
  "signals": {
    "vix": "elevated",
    "yield_spread": "compressing"
  },
  "action": "show_context_banner"
}`,
  },
  {
    id: "notif",
    icon: "bell",
    headline: "Automatizza notifiche contestuali",
    json: `{
  "trigger": "regime_shift",
  "from": "NEUTRAL",
  "to": "RISK_OFF",
  "push": {
    "title": "Regime cambiato",
    "body": "I tuoi asset bond ora performano meglio."
  }
}`,
  },
  {
    id: "plug",
    icon: "plug",
    headline: "Integra in <1 ora",
    json: `curl -X GET \\
  https://api.macrocontext.io/v1/regime \\
  -H "Authorization: Bearer $API_KEY"

# → { "regime": "HIGH_VOLATILITY", "score": 87 }`,
  },
];

// ─── SVG Icons ─────────────────────────────────────────────────────────────────

function ChartIcon({ active }: { active: boolean }) {
  return (
    <svg width="52" height="40" viewBox="0 0 52 40" fill="none" aria-hidden="true">
      {/* Chaotic red line */}
      <polyline
        points="2,30 10,20 16,26 22,12 28,22 34,16 40,26 46,18 50,28"
        fill="none"
        stroke="#FF4444"
        strokeWidth="2"
        style={{
          opacity: active ? 0 : 0.7,
          transition: "opacity 0.5s ease",
        }}
      />
      {/* Stable green line */}
      <polyline
        points="2,30 10,26 18,22 26,20 34,19 42,18 50,17"
        fill="none"
        stroke="#00FF88"
        strokeWidth="2"
        style={{
          opacity: active ? 0.9 : 0,
          strokeDasharray: 70,
          strokeDashoffset: active ? 0 : 70,
          transition: "opacity 0.4s ease 0.3s, stroke-dashoffset 0.6s ease 0.3s",
        }}
      />
      {/* End dot */}
      <circle
        cx="50" cy="17" r="3"
        fill="#00FF88"
        style={{
          opacity: active ? 1 : 0,
          transition: "opacity 0.3s ease 0.8s",
        }}
      />
    </svg>
  );
}

function BellIcon({ active }: { active: boolean }) {
  return (
    <svg width="48" height="52" viewBox="0 0 48 52" fill="none" aria-hidden="true">
      {/* Bell body */}
      <path
        d="M24 4 C14 4 10 12 10 20 L10 34 L6 38 L42 38 L38 34 L38 20 C38 12 34 4 24 4 Z"
        stroke={active ? "#00FF88" : "#404040"}
        strokeWidth="1.8"
        fill={active ? "rgba(0,255,136,0.08)" : "transparent"}
        style={{ transition: "stroke 0.4s ease, fill 0.4s ease" }}
      />
      {/* Clapper */}
      <line x1="24" y1="38" x2="24" y2="44" stroke={active ? "#00FF88" : "#404040"} strokeWidth="1.8" strokeLinecap="round" style={{ transition: "stroke 0.4s ease" }} />
      <circle cx="24" cy="46" r="3" fill={active ? "#00FF88" : "#404040"} style={{ transition: "fill 0.4s ease" }} />
      {/* Ring waves */}
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${16 - i*4} ${8 - i*3} Q24 ${2 - i*3} ${32 + i*4} ${8 - i*3}`}
          stroke="#00FF88"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          style={{
            opacity: active ? 0.7 - i * 0.25 : 0,
            transition: `opacity 0.3s ease ${0.1 + i * 0.12}s`,
          }}
        />
      ))}
    </svg>
  );
}

function PlugIcon({ active }: { active: boolean }) {
  return (
    <svg width="52" height="44" viewBox="0 0 52 44" fill="none" aria-hidden="true">
      {/* Socket */}
      <rect x="30" y="10" width="20" height="24" rx="4" stroke="#404040" strokeWidth="1.8" />
      <rect x="35" y="16" width="4" height="5" rx="1" fill="#404040" />
      <rect x="41" y="16" width="4" height="5" rx="1" fill="#404040" />
      {/* Plug body */}
      <rect
        x={active ? "14" : "4"} y="14" width="16" height="16" rx="3"
        stroke={active ? "#00FF88" : "#606060"}
        strokeWidth="1.8"
        fill={active ? "rgba(0,255,136,0.08)" : "transparent"}
        style={{ transition: "x 0.5s cubic-bezier(.34,1.56,.64,1), stroke 0.4s ease, fill 0.4s ease" }}
      />
      <line
        x1={active ? "22" : "12"} y1="17" x2={active ? "22" : "12"} y2="21"
        stroke={active ? "#00FF88" : "#606060"}
        strokeWidth="2" strokeLinecap="round"
        style={{ transition: "x1 0.5s cubic-bezier(.34,1.56,.64,1), stroke 0.4s ease" }}
      />
      <line
        x1={active ? "28" : "18"} y1="17" x2={active ? "28" : "18"} y2="21"
        stroke={active ? "#00FF88" : "#606060"}
        strokeWidth="2" strokeLinecap="round"
        style={{ transition: "x1 0.5s cubic-bezier(.34,1.56,.64,1), stroke 0.4s ease" }}
      />
      {/* Spark */}
      {active && (
        <g style={{ animation: "sparkFlash 0.6s ease forwards" }}>
          <line x1="29" y1="19" x2="32" y2="22" stroke="#00FF88" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="29" y1="25" x2="32" y2="22" stroke="#00FF88" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

// ─── Syntax highlight helper ───────────────────────────────────────────────────

function highlight(code: string): React.ReactNode {
  const lines = code.split("\n");
  return lines.map((line, li) => {
    const tokens: React.ReactNode[] = [];
    // key: value pattern
    const parts = line.split(/(\"[^\"]+\"(?=\s*:)|:\s*)|(\"[^\"]*\")|([\d.]+)|(true|false|null)/g);
    let keyMode = false;
    parts.forEach((part, pi) => {
      if (!part) return;
      if (/"[^"]+":/.test(part + ":")) { // rough key detect
        keyMode = true;
        tokens.push(<span key={pi} style={{ color: "#7FDBCA" }}>{part}</span>);
      } else if (/^:\s*$/.test(part)) {
        keyMode = false;
        tokens.push(<span key={pi} style={{ color: "#FFFFFF" }}>{part}</span>);
      } else if (/^".*"$/.test(part)) {
        tokens.push(<span key={pi} style={{ color: "#F1C40F" }}>{part}</span>);
      } else if (/^[\d.]+$/.test(part)) {
        tokens.push(<span key={pi} style={{ color: "#00FF88" }}>{part}</span>);
      } else if (/^(true|false|null)$/.test(part)) {
        tokens.push(<span key={pi} style={{ color: "#00FF88" }}>{part}</span>);
      } else if (part.startsWith("curl") || part.startsWith("#")) {
        tokens.push(<span key={pi} style={{ color: "#808080" }}>{part}</span>);
      } else {
        tokens.push(<span key={pi} style={{ color: "#C0C0C0" }}>{part}</span>);
      }
    });
    return <div key={li}>{tokens.length ? tokens : <span>&nbsp;</span>}</div>;
  });
}

// ─── Single card ──────────────────────────────────────────────────────────────

function DemoCard({
  card,
  visible,
  delay,
}: {
  card: typeof CARD_DATA[0];
  visible: boolean;
  delay: number;
}) {
  const [hovered, setHovered] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const Icon =
    card.icon === "chart" ? ChartIcon :
    card.icon === "bell"  ? BellIcon  : PlugIcon;

  return (
    <>
      <button
        onClick={() => setModalOpen(true)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          all: "unset",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
          padding: "40px 28px",
          background: hovered ? "rgba(0,255,136,0.04)" : "rgba(255,255,255,0.02)",
          border: `1px solid ${hovered ? "rgba(0,255,136,0.25)" : "rgba(255,255,255,0.07)"}`,
          borderRadius: "20px",
          cursor: "pointer",
          width: "100%",
          textAlign: "center",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(50px)",
          transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s, background 0.25s, border-color 0.25s`,
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
        }}
        aria-label={`${card.headline} — vedi output API`}
      >
        <div style={{ height: "60px", display: "flex", alignItems: "center" }}>
          <Icon active={hovered} />
        </div>
        <p style={{
          fontSize: "16px",
          fontWeight: 600,
          color: "#E0E0E0",
          lineHeight: 1.45,
          maxWidth: "200px",
        }}
          dangerouslySetInnerHTML={{ __html: card.headline }}
        />
        <span style={{
          fontFamily: "var(--font-geist-mono), monospace",
          fontSize: "11px",
          color: hovered ? "#00FF88" : "#404040",
          letterSpacing: "1px",
          transition: "color 0.2s",
        }}>
          {hovered ? "vedi output →" : "output API"}
        </span>
      </button>

      {/* JSON Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Output API"
          onClick={() => setModalOpen(false)}
          style={{
            position: "fixed", inset: 0, zIndex: 100,
            display: "flex", alignItems: "center", justifyContent: "center",
            background: "rgba(0,0,0,0.75)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            animation: "fadeUp 0.2s ease forwards",
            padding: "24px",
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: "rgba(15,15,15,0.95)",
              border: "1px solid rgba(0,255,136,0.15)",
              borderRadius: "16px",
              padding: "32px",
              maxWidth: "460px",
              width: "100%",
              animation: "fadeUp 0.25s cubic-bezier(.16,1,.3,1) forwards",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <span style={{
                fontFamily: "var(--font-geist-mono), monospace",
                fontSize: "11px",
                color: "#00FF88",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}>
                Output pronto per la tua UX
              </span>
              <button
                onClick={() => setModalOpen(false)}
                style={{
                  background: "none", border: "none",
                  color: "#606060", fontSize: "20px",
                  cursor: "pointer", lineHeight: 1,
                  padding: "0 4px",
                }}
                aria-label="Chiudi"
              >
                ×
              </button>
            </div>
            <pre style={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "13px",
              lineHeight: 1.7,
              overflowX: "auto",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            }}>
              {highlight(card.json)}
            </pre>
          </div>
        </div>
      )}
    </>
  );
}

// ─── Section ──────────────────────────────────────────────────────────────────

export default function DemoSection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id="demo"
      style={{
        background: "#0D0D0D",
        borderTop: "1px solid #151515",
        padding: "120px clamp(20px, 5vw, 80px)",
      }}
    >
      <div style={{ maxWidth: "980px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{
          textAlign: "center",
          marginBottom: "72px",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}>
          <p style={{
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "11px", color: "#00FF88",
            letterSpacing: "3px", textTransform: "uppercase",
            marginBottom: "16px",
          }}>
            Come funziona
          </p>
          <h2 style={{
            fontSize: "clamp(26px, 4vw, 42px)",
            fontWeight: 700, color: "#FFFFFF",
            lineHeight: 1.1,
          }}>
            Un'API. Tre impatti.
          </h2>
        </div>

        {/* Cards grid */}
        <div className="demo-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "16px",
        }}>
          {CARD_DATA.map((card, i) => (
            <DemoCard key={card.id} card={card} visible={visible} delay={i * 0.12} />
          ))}
        </div>

        {/* Footnote */}
        <p style={{
          textAlign: "center",
          marginTop: "48px",
          fontFamily: "var(--font-geist-mono), monospace",
          fontSize: "12px",
          color: "#303030",
          opacity: visible ? 1 : 0,
          transition: "opacity 0.7s ease 0.5s",
        }}>
          Clicca su una card per vedere l&apos;output reale dell&apos;API →
        </p>
      </div>

      <style>{`
        @keyframes sparkFlash {
          0%   { opacity: 1; }
          100% { opacity: 0; }
        }
        @media (max-width: 700px) {
          .demo-grid { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 701px) and (max-width: 960px) {
          .demo-grid { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
