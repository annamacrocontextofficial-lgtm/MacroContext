"use client";

import { useEffect, useRef, useState } from "react";

function PhoneMockup({ withContext, visible }: { withContext: boolean; visible: boolean }) {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    if (visible && withContext) {
      const t = setTimeout(() => setShowBanner(true), 900);
      return () => clearTimeout(t);
    }
  }, [visible, withContext]);

  return (
    <div
      style={{
        width: "220px", margin: "0 auto",
        background: "#1A1A1A",
        borderRadius: "32px",
        border: "6px solid #2A2A2A",
        padding: "16px 12px",
        boxShadow: withContext
          ? "0 0 60px rgba(0,255,136,0.12)"
          : "0 0 40px rgba(255,68,68,0.06)",
        opacity: visible ? 1 : 0,
        transform: visible
          ? "translateY(0) scale(1)"
          : "translateY(40px) scale(0.95)",
        transition: `opacity 0.8s ease ${withContext ? "0.3s" : "0s"}, transform 0.8s ease ${withContext ? "0.3s" : "0s"}`,
      }}
    >
      {/* Phone notch */}
      <div style={{ width: "60px", height: "6px", background: "#2A2A2A", borderRadius: "3px", margin: "0 auto 16px" }} />

      {/* App header */}
      <div style={{
        background: "#111111", borderRadius: "12px", padding: "12px",
        marginBottom: "10px", display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <span style={{ fontSize: "11px", color: "#A0A0A0", fontFamily: "var(--font-geist-mono), monospace" }}>Portfolio</span>
        <span style={{ fontSize: "11px", color: "#FF4444", fontFamily: "var(--font-geist-mono), monospace", fontWeight: 700 }}>−8.4%</span>
      </div>

      {/* Chart area */}
      <div style={{
        background: "#111111", borderRadius: "12px", padding: "12px", marginBottom: "10px",
        height: "80px", position: "relative", overflow: "hidden",
      }}>
        <svg width="100%" height="100%" viewBox="0 0 180 60" preserveAspectRatio="none">
          <polyline
            points="0,10 20,15 40,12 60,25 80,20 100,35 120,42 140,38 160,50 180,55"
            fill="none" stroke="#FF4444" strokeWidth="2"
            style={{ opacity: 0.8 }}
          />
          <polyline
            points="0,10 20,15 40,12 60,25 80,20 100,35 120,42 140,38 160,50 180,55"
            fill="url(#redGrad)" stroke="none"
            style={{ opacity: 0.15 }}
          />
          <defs>
            <linearGradient id="redGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF4444" />
              <stop offset="100%" stopColor="transparent" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Context banner — only with MacroContext */}
      {withContext && (
        <div style={{
          background: showBanner ? "rgba(0,255,136,0.08)" : "transparent",
          border: `1px solid ${showBanner ? "rgba(0,255,136,0.3)" : "transparent"}`,
          borderRadius: "10px", padding: "10px",
          marginBottom: "10px",
          transition: "all 0.6s ease",
          minHeight: "52px",
        }}>
          {showBanner && (
            <div style={{ animation: "fadeUp 0.4s ease forwards" }}>
              <p style={{ fontSize: "9px", color: "#00FF88", fontFamily: "var(--font-geist-mono), monospace", marginBottom: "4px", letterSpacing: "0.5px" }}>
                REGIME: HIGH_VOLATILITY
              </p>
              <p style={{ fontSize: "9px", color: "#A0A0A0", lineHeight: 1.4 }}>
                La volatilità attuale è nella norma per questo ciclo. Nessuna azione necessaria.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Without context — just shows red and confusion */}
      {!withContext && (
        <div style={{
          background: "rgba(255,68,68,0.05)",
          border: "1px solid rgba(255,68,68,0.1)",
          borderRadius: "10px", padding: "10px",
          marginBottom: "10px",
        }}>
          <p style={{ fontSize: "9px", color: "#FF4444", fontFamily: "var(--font-geist-mono), monospace", marginBottom: "4px" }}>
            ALERT
          </p>
          <p style={{ fontSize: "9px", color: "#606060", lineHeight: 1.4 }}>
            Il tuo portafoglio è in perdita. Contatta il supporto.
          </p>
        </div>
      )}

      {/* Notification row */}
      <div style={{
        display: "flex", gap: "6px",
        background: "#111111", borderRadius: "10px", padding: "8px 10px",
      }}>
        <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: withContext ? "#00FF88" : "#FF4444", marginTop: "3px", flexShrink: 0 }} />
        <p style={{ fontSize: "9px", color: "#606060", lineHeight: 1.4 }}>
          {withContext
            ? "Notifica calibrata: regime HIGH_VOL attivo"
            : "Hai ricevuto 14 messaggi dal supporto"}
        </p>
      </div>
    </div>
  );
}

export default function ComparisonSection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      style={{
        background: "#111111",
        padding: "120px 24px",
        borderTop: "1px solid #1A1A1A",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{
          textAlign: "center", marginBottom: "80px",
          opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}>
          <p style={{
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "12px", color: "#00FF88", letterSpacing: "3px",
            textTransform: "uppercase", marginBottom: "16px",
          }}>
            Stesso mercato. Due esperienze diverse.
          </p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 40px)", fontWeight: 700, color: "#FFFFFF" }}>
            Il contesto cambia tutto.
          </h2>
        </div>

        {/* Two phones */}
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 80px 1fr", gap: "0",
          alignItems: "center",
        }} className="comparison-grid">

          {/* Left — without */}
          <div>
            <div style={{
              textAlign: "center", marginBottom: "32px",
              opacity: visible ? 1 : 0, transition: "opacity 0.7s ease 0.1s",
            }}>
              <span style={{
                display: "inline-block", padding: "4px 12px",
                border: "1px solid rgba(255,68,68,0.3)", borderRadius: "20px",
                fontSize: "12px", color: "#FF4444",
                fontFamily: "var(--font-geist-mono), monospace",
              }}>
                Senza MacroContext
              </span>
            </div>
            <PhoneMockup withContext={false} visible={visible} />
            <div style={{
              textAlign: "center", marginTop: "28px",
              opacity: visible ? 1 : 0, transition: "opacity 0.7s ease 0.4s",
            }}>
              <p style={{ fontSize: "13px", color: "#606060", lineHeight: 1.6 }}>
                Utente confuso.<br />
                Support overload.<br />
                Churn alto.
              </p>
            </div>
          </div>

          {/* Center divider */}
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
            opacity: visible ? 1 : 0, transition: "opacity 0.7s ease 0.5s",
          }}>
            <div style={{ width: "1px", height: "80px", background: "linear-gradient(to bottom, transparent, #2A2A2A)" }} />
            <span style={{ fontSize: "18px", color: "#2A2A2A" }}>→</span>
            <div style={{ width: "1px", height: "80px", background: "linear-gradient(to bottom, #2A2A2A, transparent)" }} />
          </div>

          {/* Right — with */}
          <div>
            <div style={{
              textAlign: "center", marginBottom: "32px",
              opacity: visible ? 1 : 0, transition: "opacity 0.7s ease 0.2s",
            }}>
              <span style={{
                display: "inline-block", padding: "4px 12px",
                border: "1px solid rgba(0,255,136,0.3)", borderRadius: "20px",
                fontSize: "12px", color: "#00FF88",
                fontFamily: "var(--font-geist-mono), monospace",
              }}>
                Con MacroContext
              </span>
            </div>
            <PhoneMockup withContext visible={visible} />
            <div style={{
              textAlign: "center", marginTop: "28px",
              opacity: visible ? 1 : 0, transition: "opacity 0.7s ease 0.5s",
            }}>
              <p style={{ fontSize: "13px", color: "#A0A0A0", lineHeight: 1.6 }}>
                Utente informato.<br />
                Support scarico.<br />
                Retention alta.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom label */}
        <div style={{
          textAlign: "center", marginTop: "72px",
          opacity: visible ? 1 : 0, transition: "opacity 0.7s ease 0.6s",
        }}>
          <p style={{
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "13px", color: "#404040",
          }}>
            Il banner contestuale si attiva automaticamente quando MacroContext rileva HIGH_VOLATILITY.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .comparison-grid {
            grid-template-columns: 1fr !important;
          }
          .comparison-grid > div:nth-child(2) { display: none; }
        }
      `}</style>
    </section>
  );
}
