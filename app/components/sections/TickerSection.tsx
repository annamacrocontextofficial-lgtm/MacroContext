"use client";

const ITEMS = [
  { label: "VIX", value: "28.4", change: "↑", color: "#FF4444" },
  { label: "S&P 500", value: "5.124", change: "↓ −1.2%", color: "#FF4444" },
  { label: "YIELD 10Y", value: "4.21%", change: "↓", color: "#FF4444" },
  { label: "YIELD 2Y", value: "4.83%", change: "↑", color: "#FF4444" },
  { label: "DXY", value: "104.8", change: "↑ +0.4%", color: "#FF4444" },
  { label: "GOLD", value: "2.341$", change: "↑ +0.8%", color: "#00FF88" },
  { label: "REGIME", value: "HIGH_VOLATILITY", change: "●", color: "#FF4444" },
  { label: "RISK SCORE", value: "0.82", change: "↑", color: "#FF4444" },
  { label: "FED STANCE", value: "HAWKISH", change: "", color: "#FFB347" },
  { label: "SPREADS HY", value: "WIDENING", change: "↑", color: "#FF4444" },
  { label: "MOVE IDX", value: "112.3", change: "↑", color: "#FF4444" },
  { label: "PMI", value: "47.3", change: "↓", color: "#FF4444" },
  { label: "CONFIDENCE", value: "91%", change: "", color: "#00FF88" },
  { label: "LATENCY", value: "181ms", change: "", color: "#00FF88" },
];

// Duplicate for seamless loop
const ALL = [...ITEMS, ...ITEMS];

export default function TickerSection() {
  return (
    <div
      style={{
        background: "#111111",
        borderTop: "1px solid #1E1E1E",
        borderBottom: "1px solid #1E1E1E",
        padding: "14px 0",
        overflow: "hidden",
        position: "relative",
      }}
      aria-hidden="true"
    >
      {/* Left fade */}
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0, width: "80px", zIndex: 2,
        background: "linear-gradient(to right, #111111, transparent)",
        pointerEvents: "none",
      }} />
      {/* Right fade */}
      <div style={{
        position: "absolute", right: 0, top: 0, bottom: 0, width: "80px", zIndex: 2,
        background: "linear-gradient(to left, #111111, transparent)",
        pointerEvents: "none",
      }} />

      <div
        style={{
          display: "flex", gap: "0",
          animation: "tickerScroll 40s linear infinite",
          width: "max-content",
        }}
      >
        {ALL.map((item, i) => (
          <div
            key={i}
            style={{
              display: "flex", alignItems: "center", gap: "8px",
              padding: "0 28px",
              borderRight: "1px solid #1E1E1E",
              whiteSpace: "nowrap",
            }}
          >
            <span style={{
              fontSize: "10px", color: "#404040",
              fontFamily: "var(--font-geist-mono), monospace",
              letterSpacing: "1px", textTransform: "uppercase",
            }}>
              {item.label}
            </span>
            <span style={{
              fontSize: "13px", color: item.color,
              fontFamily: "var(--font-geist-mono), monospace",
              fontWeight: 600,
            }}>
              {item.value}
            </span>
            {item.change && (
              <span style={{ fontSize: "11px", color: item.color, opacity: 0.7 }}>
                {item.change}
              </span>
            )}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes tickerScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
