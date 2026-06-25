"use client";

export default function FooterSection() {
  return (
    <footer style={{
      background: "#0A0A0A",
      borderTop: "1px solid #1A1A1A",
      padding: "48px 24px",
    }}>
      <div style={{
        maxWidth: "900px", margin: "0 auto",
        display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "40px",
      }} className="footer-grid">

        {/* Col 1 - Brand */}
        <div>
          <p style={{
            fontFamily: "var(--font-geist-mono), monospace",
            fontSize: "16px", fontWeight: 700, color: "#FFFFFF", marginBottom: "10px",
          }}>
            MacroContext
          </p>
          <p style={{ fontSize: "13px", color: "#606060", lineHeight: 1.6, marginBottom: "16px" }}>
            L&apos;API di rischio macro-condizionale per fintech e wealthtech retail.
          </p>
          <p style={{ fontSize: "12px", color: "#404040" }}>
            © 2026 MacroContext. Tutti i diritti riservati.
          </p>
        </div>

        {/* Col 2 - Links */}
        <div>
          <p style={{ fontSize: "11px", color: "#606060", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "14px" }}>
            Prodotto
          </p>
          {["Demo", "Documentazione API", "Pricing"].map((link) => (
            <a
              key={link}
              href="#waitlist"
              style={{ display: "block", fontSize: "14px", color: "#A0A0A0", textDecoration: "none", marginBottom: "8px", transition: "color 0.2s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#FFFFFF"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#A0A0A0"; }}
            >
              {link}
            </a>
          ))}
          <p style={{ fontSize: "11px", color: "#606060", letterSpacing: "2px", textTransform: "uppercase", margin: "20px 0 14px" }}>
            Legale
          </p>
          {["Privacy Policy", "Cookie Policy", "GDPR"].map((link) => (
            <a
              key={link}
              href="#"
              style={{ display: "block", fontSize: "14px", color: "#A0A0A0", textDecoration: "none", marginBottom: "8px", transition: "color 0.2s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#FFFFFF"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#A0A0A0"; }}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Col 3 - Social & Contact */}
        <div>
          <p style={{ fontSize: "11px", color: "#606060", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "14px" }}>
            Seguici
          </p>
          {[
            { label: "Instagram", href: "#" },
            { label: "TikTok", href: "#" },
            { label: "X (Twitter)", href: "#" },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              style={{ display: "block", fontSize: "14px", color: "#A0A0A0", textDecoration: "none", marginBottom: "8px", transition: "color 0.2s" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#00FF88"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#A0A0A0"; }}
            >
              {label}
            </a>
          ))}
          <p style={{ fontSize: "11px", color: "#606060", letterSpacing: "2px", textTransform: "uppercase", margin: "20px 0 14px" }}>
            Contatto
          </p>
          <a
            href="mailto:api@macrocontext.io"
            style={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "14px", color: "#A0A0A0", textDecoration: "none", transition: "color 0.2s",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#FFFFFF"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#A0A0A0"; }}
          >
            api@macrocontext.io
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) { .footer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  );
}
