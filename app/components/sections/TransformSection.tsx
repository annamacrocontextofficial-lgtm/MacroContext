"use client";

import { useEffect, useRef, useState } from "react";

const REGIMES = [
  { key: "HIGH_VOLATILITY", label: "HIGH_VOL · VIX 28.4 ↑", color: "#FF4444", active: true },
  { key: "RISK_ON",         label: "RISK_ON · VIX < 18",    color: "#00FF88", active: false },
  { key: "RISK_OFF",        label: "RISK_OFF · Safe haven",  color: "#FFB347", active: false },
  { key: "STAGFLATION",     label: "STAGFLATION · CPI ↑",   color: "#FF8C00", active: false },
  { key: "NEUTRAL",         label: "NEUTRAL · In attesa",    color: "#808080", active: false },
];

const JSON_SNIPPETS: Record<string, string> = {
  HIGH_VOLATILITY: `{
  "regime": "HIGH_VOLATILITY",
  "confidence": 0.91,
  "risk_score": 0.82,
  "signals": {
    "vix": { "value": 28.4, "status": "ELEVATED" },
    "yield_curve": { "value": "INVERTED", "status": "ALERT" },
    "fed_stance": { "value": "HAWKISH", "status": "NEUTRAL" },
    "credit_spreads": { "value": "WIDENING", "status": "ALERT" }
  },
  "contextual_label": "Regime di alta volatilità sistemica.",
  "ttl_seconds": 60
}`,
  RISK_ON: `{
  "regime": "RISK_ON",
  "confidence": 0.87,
  "risk_score": 0.18,
  "signals": {
    "vix": { "value": 14.2, "status": "LOW" },
    "yield_curve": { "value": "NORMAL", "status": "OK" },
    "fed_stance": { "value": "DOVISH", "status": "POSITIVE" }
  },
  "contextual_label": "Mercato in risk-on. Appetito al rischio elevato.",
  "ttl_seconds": 60
}`,
  RISK_OFF: `{
  "regime": "RISK_OFF",
  "confidence": 0.79,
  "risk_score": 0.55,
  "signals": {
    "vix": { "value": 22.1, "status": "ELEVATED" },
    "yield_curve": { "value": "FLAT", "status": "CAUTION" },
    "gold": { "value": "RISING", "status": "ALERT" }
  },
  "contextual_label": "Fuga verso asset sicuri in corso.",
  "ttl_seconds": 60
}`,
  STAGFLATION: `{
  "regime": "STAGFLATION",
  "confidence": 0.72,
  "risk_score": 0.71,
  "signals": {
    "cpi": { "value": "ELEVATED", "status": "ALERT" },
    "pmi": { "value": 47.3, "status": "CONTRACTION" },
    "yield_curve": { "value": "FLAT", "status": "CAUTION" }
  },
  "contextual_label": "Pressioni inflazionistiche con crescita debole.",
  "ttl_seconds": 60
}`,
  NEUTRAL: `{
  "regime": "NEUTRAL",
  "confidence": 0.65,
  "risk_score": 0.38,
  "signals": {
    "vix": { "value": 19.8, "status": "MODERATE" },
    "yield_curve": { "value": "NORMAL", "status": "OK" },
    "momentum": { "value": "MIXED", "status": "NEUTRAL" }
  },
  "contextual_label": "Mercato in attesa. Segnali misti.",
  "ttl_seconds": 60
}`,
};

function syntaxHighlight(json: string) {
  return json
    .replace(/("[\w_]+"):/g, '<span style="color:#A0A0A0">$1</span>:')
    .replace(/: (".*?")/g, ': <span style="color:#00FF88">$1</span>')
    .replace(/: (\d+\.?\d*)/g, ': <span style="color:#FFB347">$1</span>')
    .replace(/: (true|false|null)/g, ': <span style="color:#FF4444">$1</span>');
}

export default function TransformSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [selectedRegime, setSelectedRegime] = useState("HIGH_VOLATILITY");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON_SNIPPETS[selectedRegime]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const active = REGIMES.find((r) => r.key === selectedRegime)!;

  return (
    <section
      id="transform"
      ref={sectionRef}
      style={{ background: "#0D0D0D", padding: "120px 24px" }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

        {/* Narrative header */}
        <div style={{ marginBottom: "72px" }}>
          {(["15 nodi processati.", "Regime rilevato in 181ms.", "JSON pronto per la tua UX."] as const).map((line, i) => (
            <p
              key={line}
              style={{
                fontFamily: i === 0 ? "var(--font-geist-mono), monospace" : undefined,
                fontSize: i === 0 ? "13px" : "clamp(24px, 4vw, 36px)",
                color: i === 0 ? "#00FF88" : i === 1 ? "#FFFFFF" : "#A0A0A0",
                letterSpacing: i === 0 ? "3px" : undefined,
                textTransform: i === 0 ? "uppercase" : undefined,
                marginBottom: i === 0 ? "16px" : "8px",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(30px)",
                transition: `opacity 0.7s ease ${i * 0.15}s, transform 0.7s ease ${i * 0.15}s`,
              }}
            >
              {line}
            </p>
          ))}
        </div>

        {/* Two-column layout */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "start" }}
          className="responsive-grid"
        >
          {/* Left: Regime selector */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(30px)",
              transition: "opacity 0.7s ease 0.3s, transform 0.7s ease 0.3s",
            }}
          >
            <p style={{ fontSize: "12px", color: "#606060", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "20px", fontFamily: "var(--font-geist-mono), monospace" }}>
              5 regimi rilevabili
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {REGIMES.map((r) => (
                <button
                  key={r.key}
                  onClick={() => setSelectedRegime(r.key)}
                  style={{
                    display: "flex", alignItems: "center", gap: "12px",
                    padding: "14px 18px", borderRadius: "8px",
                    border: `1px solid ${selectedRegime === r.key ? r.color + "50" : "rgba(255,255,255,0.06)"}`,
                    background: selectedRegime === r.key ? r.color + "0A" : "transparent",
                    cursor: "pointer", textAlign: "left",
                    transition: "border-color 0.2s, background 0.2s",
                  }}
                >
                  <span
                    style={{
                      width: "8px", height: "8px", borderRadius: "50%",
                      background: r.color, flexShrink: 0,
                      boxShadow: selectedRegime === r.key ? `0 0 10px ${r.color}` : "none",
                      animation: r.key === "HIGH_VOLATILITY" && selectedRegime === r.key
                        ? "redPulse 1.5s ease infinite" : "none",
                    }}
                  />
                  <span style={{ fontFamily: "var(--font-geist-mono), monospace", fontSize: "13px", color: selectedRegime === r.key ? r.color : "#A0A0A0" }}>
                    {r.label}
                  </span>
                </button>
              ))}
            </div>

            {/* Active regime card */}
            <div
              style={{
                marginTop: "32px", padding: "24px",
                borderRadius: "12px",
                background: "rgba(255,255,255,0.03)",
                border: `1px solid ${active.color}30`,
                backdropFilter: "blur(20px)",
              }}
            >
              <p style={{ fontSize: "11px", color: "#606060", letterSpacing: "2px", textTransform: "uppercase", fontFamily: "var(--font-geist-mono), monospace", marginBottom: "12px" }}>
                Regime Attivo
              </p>
              <p style={{ fontSize: "22px", fontWeight: 700, color: active.color, marginBottom: "16px" }}>
                {selectedRegime.replace("_", " ")}
              </p>
              {[
                ["Confidence", "0.91"],
                ["Risk Score", selectedRegime === "HIGH_VOLATILITY" ? "0.82" : selectedRegime === "RISK_ON" ? "0.18" : "0.55"],
                ["VIX", selectedRegime === "HIGH_VOLATILITY" ? "28.4 ↑" : selectedRegime === "RISK_ON" ? "14.2" : "22.1"],
                ["Aggiornato", "ogni 60s"],
              ].map(([k, v]) => (
                <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                  <span style={{ fontSize: "13px", color: "#606060", fontFamily: "var(--font-geist-mono), monospace" }}>{k}</span>
                  <span style={{ fontSize: "13px", color: "#FFFFFF", fontFamily: "var(--font-geist-mono), monospace" }}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: JSON output */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(40px)",
              transition: "opacity 0.7s ease 0.5s, transform 0.7s ease 0.5s",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <span style={{ fontSize: "12px", color: "#606060", fontFamily: "var(--font-geist-mono), monospace", letterSpacing: "2px" }}>
                GET /v1/regime · 200 OK · 181ms
              </span>
              <button
                onClick={handleCopy}
                style={{
                  fontSize: "12px", color: copied ? "#00FF88" : "#606060",
                  background: "none", border: "none", cursor: "pointer",
                  fontFamily: "var(--font-geist-mono), monospace",
                  transition: "color 0.2s",
                }}
              >
                {copied ? "Copiato ✓" : "Copia"}
              </button>
            </div>
            <div
              style={{
                background: "#111111", border: "1px solid #2A2A2A",
                borderRadius: "12px", padding: "28px",
                overflowX: "auto",
              }}
            >
              <pre
                style={{
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontSize: "13px", lineHeight: 1.7, color: "#FFFFFF",
                  whiteSpace: "pre-wrap", wordBreak: "break-word",
                }}
                dangerouslySetInnerHTML={{ __html: syntaxHighlight(JSON_SNIPPETS[selectedRegime]) }}
              />
            </div>
            <p style={{ marginTop: "16px", fontSize: "13px", color: "#404040", fontFamily: "var(--font-geist-mono), monospace" }}>
              ← Clicca un regime per vedere l&apos;output corrispondente
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .responsive-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
