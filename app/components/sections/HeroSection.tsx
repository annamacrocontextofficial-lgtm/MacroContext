"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";

const HeroCanvas = dynamic(() => import("../3d/HeroCanvas"), {
  ssr: false,
  loading: () => null,
});

// ─── Social links ─────────────────────────────────────────────────────────────

const SOCIAL = [
  { label: "IG",     handle: "@anna.borioni",  href: "https://instagram.com/anna.borioni" },
  { label: "TikTok", handle: "@.annaborioni",  href: "https://tiktok.com/@.annaborioni"   },
  { label: "X",      handle: "@_annaborioni",  href: "https://x.com/_annaborioni"         },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef  = useRef<number>(0);
  const mouseRef   = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);

  useEffect(() => { setReady(true); }, []);

  // Scroll progress: 0 (top of section) → 1 (bottom)
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      scrollRef.current = Math.max(0, Math.min(1, -top / height));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Normalized mouse (−1 … +1)
  const onMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseRef.current = {
      x: ((e.clientX - rect.left) / rect.width)  * 2 - 1,
      y: -((e.clientY - rect.top)  / rect.height) * 2 + 1,
    };
  }, []);

  const onMouseLeave = useCallback(() => {
    mouseRef.current = { x: 0, y: 0 };
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      ref={sectionRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        position: "relative",
        height: "100vh",
        minHeight: "600px",
        background: "#0D0D0D",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* 3-D particle canvas */}
      <div style={{ position: "absolute", inset: 0 }}>
        <HeroCanvas scrollRef={scrollRef} mouseRef={mouseRef} />
      </div>

      {/* Vignette — improves text legibility without hiding particles */}
      <div aria-hidden="true" style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background:
          "radial-gradient(ellipse 75% 75% at 50% 50%, transparent 25%, rgba(13,13,13,0.55) 70%, #0D0D0D 100%)",
      }} />

      {/* Nav */}
      <nav style={{
        position: "relative", zIndex: 10,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "28px clamp(20px, 5vw, 48px)",
        opacity: ready ? 1 : 0,
        transition: "opacity 0.7s ease",
      }}>
        <span style={{
          fontFamily: "var(--font-geist-mono), monospace",
          fontSize: "13px", fontWeight: 700,
          letterSpacing: "2.5px", color: "#FFFFFF",
        }}>
          MACROCONTEXT
        </span>
        <button
          onClick={() => scrollTo("waitlist")}
          style={{
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "11px", color: "#606060",
            background: "none", border: "none", cursor: "pointer",
            letterSpacing: "1.5px", textTransform: "uppercase",
          }}
        >
          Per i Fintech ↓
        </button>
      </nav>

      {/* Headline block */}
      <div style={{
        position: "relative", zIndex: 10,
        flex: 1,
        display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center",
        textAlign: "center",
        padding: "0 24px",
        opacity: ready ? 1 : 0,
        transform: ready ? "translateY(0)" : "translateY(24px)",
        transition: "opacity 0.9s ease 0.25s, transform 0.9s ease 0.25s",
      }}>
        <p style={{
          fontFamily: "var(--font-geist-mono), monospace",
          fontSize: "11px", color: "#00FF88",
          letterSpacing: "3px", textTransform: "uppercase",
          marginBottom: "22px",
        }}>
          Macro Regime API
        </p>

        <h1 className="hero-h1" style={{
          fontSize: "clamp(36px, 6.5vw, 80px)",
          fontWeight: 800,
          lineHeight: 1.08,
          letterSpacing: "-1px",
          color: "#FFFFFF",
          marginBottom: "22px",
          maxWidth: "820px",
        }}>
          Il mercato parla.
          <br />
          Tu capisci?
        </h1>

        <p style={{
          fontSize: "clamp(14px, 1.8vw, 17px)",
          color: "#707070",
          lineHeight: 1.7,
          marginBottom: "40px",
          maxWidth: "380px",
        }}>
          API rischio macro-condizionale per fintech retail.
          Contesto in tempo reale. Latenza &lt;200ms.
        </p>

        <button
          onClick={() => scrollTo("waitlist")}
          className="hero-cta"
          style={{
            display: "inline-flex", alignItems: "center", gap: "10px",
            padding: "15px 34px",
            background: "transparent",
            border: "1px solid rgba(255,255,255,0.22)",
            borderRadius: "8px",
            color: "#FFFFFF",
            fontSize: "15px", fontWeight: 600,
            cursor: "pointer", fontFamily: "inherit",
            transition: "border-color 0.25s, background 0.25s",
          }}
          onMouseEnter={e => {
            const b = e.currentTarget as HTMLButtonElement;
            b.style.borderColor = "rgba(0,255,136,0.55)";
            b.style.background  = "rgba(0,255,136,0.06)";
          }}
          onMouseLeave={e => {
            const b = e.currentTarget as HTMLButtonElement;
            b.style.borderColor = "rgba(255,255,255,0.22)";
            b.style.background  = "transparent";
          }}
        >
          Attiva il Contesto
          <span style={{ display: "inline-block", animation: "arrowBounce 2s ease-in-out infinite" }}>↓</span>
        </button>
      </div>

      {/* Social badge — bottom-right on desktop, bottom-centre on mobile */}
      <div className="hero-badge" style={{
        position: "absolute", bottom: "28px",
        zIndex: 10,
        display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
        opacity: ready ? 1 : 0,
        transition: "opacity 0.9s ease 0.55s",
      }}>
        {/* Beta pill */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "8px",
          padding: "7px 14px",
          background: "rgba(255,255,255,0.04)",
          backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "24px",
        }}>
          <span aria-hidden="true" style={{
            width: "6px", height: "6px", borderRadius: "50%",
            background: "#FF4444", boxShadow: "0 0 5px #FF4444",
            display: "inline-block",
            animation: "redPulse 2.2s ease-in-out infinite",
          }} />
          <span style={{
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "11px", color: "#909090", letterSpacing: "0.5px",
          }}>
            Beta Chiusa · 50 Posti
          </span>
        </div>

        {/* Social links — hidden on mobile to avoid clutter */}
        <div className="hero-social-links" style={{ display: "flex", gap: "6px", flexWrap: "wrap", justifyContent: "center" }}>
          {SOCIAL.map(({ label, handle, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex", alignItems: "center", gap: "5px",
                padding: "5px 11px",
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "14px",
                color: "#606060",
                fontSize: "11px",
                textDecoration: "none",
                fontFamily: "var(--font-geist-mono), monospace",
                transition: "color 0.2s, border-color 0.2s",
              }}
              onMouseEnter={e => {
                const a = e.currentTarget as HTMLAnchorElement;
                a.style.color = "#00FF88";
                a.style.borderColor = "rgba(0,255,136,0.3)";
              }}
              onMouseLeave={e => {
                const a = e.currentTarget as HTMLAnchorElement;
                a.style.color = "#606060";
                a.style.borderColor = "rgba(255,255,255,0.08)";
              }}
            >
              <span style={{ fontSize: "10px", color: "#404040" }}>{label}</span>
              {handle}
            </a>
          ))}
        </div>
      </div>

      {/* Scroll line — bottom-centre */}
      <div aria-hidden="true" style={{
        position: "absolute", bottom: "24px", left: "50%",
        transform: "translateX(-50%)",
        zIndex: 10, pointerEvents: "none",
        opacity: ready ? 0.28 : 0,
        transition: "opacity 1s ease 1s",
      }}>
        <div style={{
          width: "1px", height: "44px",
          background: "linear-gradient(to bottom, transparent, #505050)",
          animation: "scrollFade 2.2s ease-in-out infinite",
        }} />
      </div>

      <style>{`
        @keyframes arrowBounce {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(5px); }
        }
        @keyframes scrollFade {
          0%, 100% { opacity: 0.4; transform: scaleY(0.85); transform-origin: top; }
          50%       { opacity: 1;   transform: scaleY(1.15); transform-origin: top; }
        }

        /* Mobile: badge centred at bottom */
        .hero-badge {
          right: clamp(16px, 4vw, 40px);
          align-items: flex-end;
        }
        @media (max-width: 640px) {
          .hero-badge {
            right: 50%;
            transform: translateX(50%);
            align-items: center;
            bottom: 20px;
          }
          /* Hide social pill links on mobile — they're in the waitlist section */
          .hero-social-links { display: none !important; }
          /* Tighten heading on mobile */
          .hero-h1 { letter-spacing: -0.5px !important; }
        }
      `}</style>
    </section>
  );
}
