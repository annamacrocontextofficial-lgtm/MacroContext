"use client";

import { useEffect, useRef, useState } from "react";

function useCountUp(target: number, decimals: number, started: boolean, duration = 1800) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!started) return;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(parseFloat((eased * target).toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [started, target, decimals, duration]);
  return value;
}

const STATS = [
  { value: 181, decimals: 0, suffix: "ms", label: "Latenza media API", color: "#00FF88" },
  { value: 15,  decimals: 0, suffix: "",   label: "Nodi macro processati", color: "#00FF88" },
  { value: 5,   decimals: 0, suffix: "",   label: "Regimi rilevabili", color: "#00FF88" },
  { value: 99.9,decimals: 1, suffix: "%",  label: "Uptime target SLA", color: "#00FF88" },
];

function StatItem({ stat, started, index }: { stat: typeof STATS[0]; started: boolean; index: number }) {
  const val = useCountUp(stat.value, stat.decimals, started, 1600 + index * 100);
  return (
    <div
      style={{
        textAlign: "center", padding: "48px 24px",
        borderRight: index < STATS.length - 1 ? "1px solid #1E1E1E" : "none",
        opacity: started ? 1 : 0,
        transform: started ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.7s ease ${index * 0.1}s, transform 0.7s ease ${index * 0.1}s`,
      }}
    >
      <p style={{
        fontSize: "clamp(40px, 6vw, 64px)", fontWeight: 700,
        fontFamily: "var(--font-geist-mono), monospace",
        color: stat.color, lineHeight: 1, marginBottom: "12px",
        letterSpacing: "-2px",
      }}>
        {stat.decimals > 0 ? val.toFixed(stat.decimals) : Math.floor(val)}{stat.suffix}
      </p>
      <p style={{ fontSize: "14px", color: "#606060", letterSpacing: "1px", textTransform: "uppercase" }}>
        {stat.label}
      </p>
    </div>
  );
}

export default function StatsSection() {
  const ref = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      style={{
        background: "#0D0D0D",
        borderTop: "1px solid #1A1A1A",
        borderBottom: "1px solid #1A1A1A",
      }}
    >
      <div
        style={{
          maxWidth: "1100px", margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
        }}
        className="stats-grid"
      >
        {STATS.map((s, i) => (
          <StatItem key={s.label} stat={s} started={started} index={i} />
        ))}
      </div>

      <style>{`
        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: 1fr 1fr !important;
          }
          .stats-grid > div {
            border-right: none !important;
            border-bottom: 1px solid #1E1E1E;
          }
        }
      `}</style>
    </section>
  );
}
