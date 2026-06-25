"use client";

import { useEffect, useRef, useState } from "react";

function ChartIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M4 36 Q10 20 16 28 Q22 36 28 16 Q34 4 44 12"
        stroke="#FF4444" strokeWidth="2" fill="none"
        strokeLinecap="round" strokeLinejoin="round"
        style={{
          strokeDasharray: 200,
          animation: "lineGrow 2.5s ease-in-out infinite alternate",
        }}
      />
      <path
        d="M4 24 Q14 24 24 24 Q34 24 44 24"
        stroke="#00FF88" strokeWidth="2" fill="none"
        strokeLinecap="round"
        style={{ opacity: 0, animation: "fadeUp 2.5s ease-in-out infinite alternate 1.2s" }}
      />
    </svg>
  );
}

function NotifIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="7" stroke="#00FF88" strokeWidth="2" />
      <line x1="31" y1="17" x2="40" y2="8"  stroke="#00FF88" strokeWidth="2" strokeLinecap="round"
        style={{ animation: "notifStagger1 2s ease-in-out infinite" }} />
      <line x1="34" y1="24" x2="44" y2="24" stroke="#00FF88" strokeWidth="2" strokeLinecap="round"
        style={{ animation: "notifStagger2 2s ease-in-out infinite 0.3s" }} />
      <line x1="31" y1="31" x2="40" y2="40" stroke="#00FF88" strokeWidth="2" strokeLinecap="round"
        style={{ animation: "notifStagger3 2s ease-in-out infinite 0.6s" }} />
    </svg>
  );
}

function PlugIcon() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="16" y="4" width="16" height="24" rx="4" stroke="#00FF88" strokeWidth="2"
        style={{ animation: "plugBounce 2s ease-in-out infinite" }} />
      <line x1="24" y1="28" x2="24" y2="36" stroke="#00FF88" strokeWidth="2" strokeLinecap="round"
        style={{ animation: "plugBounce 2s ease-in-out infinite" }} />
      <rect x="14" y="36" width="20" height="8" rx="3" stroke="#00FF88" strokeWidth="2" />
      <line x1="18" y1="4"  x2="18" y2="10" stroke="#00FF88" strokeWidth="2" strokeLinecap="round" />
      <line x1="30" y1="4"  x2="30" y2="10" stroke="#00FF88" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="38" r="1.5" fill="#00FF88"
        style={{ animation: "notifStagger2 1.5s ease-in-out infinite" }} />
    </svg>
  );
}

const CARDS = [
  {
    Icon: ChartIcon,
    title: "Riduci il churn durante la volatilità",
    body: "Utenti che capiscono cosa sta succedendo non vendono in panico. MacroContext dà alla tua app le parole giuste al momento giusto.",
    stat: "+2,1× ticket supporto durante drawdown senza contesto.",
    statColor: "#FF4444",
  },
  {
    Icon: NotifIcon,
    title: "Automatizza notifiche contestuali",
    body: "Il regime cambia. La tua app lo sa in 60 secondi e aggiorna tono, contenuto e priorità delle comunicazioni in automatico.",
    stat: "Webhook su regime change event. Latenza: 181ms.",
    statColor: "#00FF88",
  },
  {
    Icon: PlugIcon,
    title: "Integrazione in meno di un'ora",
    body: "REST endpoint documentato. SDK JavaScript e Python. Free tier senza carta di credito. Il tuo team integra oggi.",
    stat: "Free tier: 100 req/giorno. Nessuna approvazione budget.",
    statColor: "#00FF88",
  },
];

export default function ValueSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ background: "#111111", padding: "120px 24px" }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* Header */}
        <div
          style={{
            textAlign: "center", marginBottom: "72px",
            opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#FFFFFF", marginBottom: "16px" }}>
            Perché i team di prodotto scelgono MacroContext.
          </h2>
          <p style={{ fontSize: "18px", color: "#A0A0A0", maxWidth: "520px", margin: "0 auto", lineHeight: 1.6 }}>
            Non un nuovo dato da monitorare. Il layer che trasforma tutti i dati che hai già in contesto azionabile.
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }} className="value-grid">
          {CARDS.map(({ Icon, title, body, stat, statColor }, i) => (
            <div
              key={title}
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "16px", padding: "40px 32px",
                transition: "border-color 0.3s, box-shadow 0.3s",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(40px)",
                transitionDelay: `${0.1 + i * 0.12}s`,
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(0,255,136,0.3)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "0 0 40px rgba(0,255,136,0.05)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.08)";
                (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
              }}
            >
              <Icon />
              <h3 style={{ fontSize: "20px", fontWeight: 700, color: "#FFFFFF", marginTop: "24px", marginBottom: "12px", lineHeight: 1.3 }}>
                {title}
              </h3>
              <p style={{ fontSize: "15px", color: "#A0A0A0", lineHeight: 1.7 }}>
                {body}
              </p>
              <p style={{
                marginTop: "24px", paddingTop: "20px",
                borderTop: "1px solid rgba(255,255,255,0.06)",
                fontSize: "12px", color: statColor,
                fontFamily: "var(--font-geist-mono), monospace", lineHeight: 1.5,
              }}>
                {stat}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          style={{
            textAlign: "center", marginTop: "56px",
            opacity: visible ? 1 : 0, transition: "opacity 0.7s ease 0.5s",
          }}
        >
          <a
            href="#waitlist"
            style={{
              display: "inline-block",
              border: "1px solid #00FF88", color: "#00FF88",
              padding: "14px 36px", borderRadius: "4px",
              fontSize: "16px", textDecoration: "none",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "rgba(0,255,136,0.08)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; }}
          >
            Richiedi accesso anticipato →
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { .value-grid { grid-template-columns: 1fr !important; } }
        @media (min-width: 600px) and (max-width: 900px) { .value-grid { grid-template-columns: 1fr 1fr !important; } }
      `}</style>
    </section>
  );
}
