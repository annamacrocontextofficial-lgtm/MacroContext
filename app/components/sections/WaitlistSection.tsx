"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const RUOLI = ["CTO", "Head of Product", "Founder", "Altro"] as const;

const schema = z.object({
  email:   z.string().email("Inserisci un'email valida"),
  role:    z.string().optional(),
  azienda: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

const SOCIAL = [
  { label: "Instagram", handle: "@anna.borioni",  href: "https://instagram.com/anna.borioni" },
  { label: "TikTok",    handle: "@.annaborioni",  href: "https://tiktok.com/@.annaborioni"   },
  { label: "X",         handle: "@_annaborioni",  href: "https://x.com/_annaborioni"         },
];

function Explosion({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 20 }}>
      {Array.from({ length: 28 }).map((_, i) => {
        const angle = (i / 28) * 360;
        const dist  = 70 + Math.random() * 120;
        return (
          <div key={i} style={{
            position: "absolute", top: "50%", left: "50%",
            width: "5px", height: "5px", borderRadius: "50%",
            background: i % 3 === 0 ? "#FFFFFF" : "#00FF88",
            ["--ex" as string]: `${Math.cos((angle * Math.PI) / 180) * dist}px`,
            ["--ey" as string]: `${Math.sin((angle * Math.PI) / 180) * dist}px`,
            animation: "explosionParticle 0.9s ease-out forwards",
          }} />
        );
      })}
    </div>
  );
}

function StarIcon() {
  return (
    <svg width="52" height="52" viewBox="0 0 48 48" fill="none" aria-hidden="true"
      style={{ animation: "starSpin 8s linear infinite" }}>
      <path d="M24 4 L26.5 21.5 L44 24 L26.5 26.5 L24 44 L21.5 26.5 L4 24 L21.5 21.5 Z"
        stroke="#00FF88" strokeWidth="1.5" fill="none" strokeLinejoin="round" />
      <path d="M24 12 L25.2 22.8 L36 24 L25.2 25.2 L24 36 L22.8 25.2 L12 24 L22.8 22.8 Z"
        fill="#00FF88" opacity="0.25" />
    </svg>
  );
}

const fieldBase: React.CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "10px",
  padding: "15px 18px",
  fontSize: "15px",
  color: "#FFFFFF",
  fontFamily: "inherit",
  outline: "none",
  transition: "border-color 0.2s, box-shadow 0.2s",
};

export default function WaitlistSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible,   setVisible]   = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [explode,   setExplode]   = useState(false);
  const [serverErr, setServerErr] = useState("");

  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<FormData>({ resolver: zodResolver(schema) });

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.2 },
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  const onSubmit = async (data: FormData) => {
    setServerErr("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setExplode(true);
      setTimeout(() => { setExplode(false); setSubmitted(true); }, 900);
    } catch {
      setServerErr("Qualcosa è andato storto. Riprova o scrivi a api@macrocontext.io");
    }
  };

  const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = "rgba(0,255,136,0.55)";
    e.currentTarget.style.boxShadow   = "0 0 0 3px rgba(0,255,136,0.07)";
  };
  const onBlur = (hasErr: boolean) =>
    (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
      e.currentTarget.style.borderColor = hasErr ? "#FF4444" : "rgba(255,255,255,0.1)";
      e.currentTarget.style.boxShadow   = "none";
    };

  return (
    <section id="waitlist" ref={sectionRef} style={{
      background: "radial-gradient(ellipse at center, rgba(0,255,136,0.04) 0%, #0D0D0D 65%)",
      padding: "140px clamp(20px,5vw,80px) 80px",
      borderTop: "1px solid #151515",
    }}>
      <div style={{ maxWidth: "480px", margin: "0 auto" }}>

        {/* Header */}
        <div style={{
          textAlign: "center", marginBottom: "52px",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(30px)",
          transition: "opacity 0.7s ease, transform 0.7s ease",
        }}>
          <p style={{ fontFamily: "var(--font-geist-mono),monospace", fontSize: "11px", color: "#00FF88", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "18px" }}>
            MacroContext
          </p>
          <h2 style={{ fontSize: "clamp(28px,4vw,44px)", fontWeight: 700, color: "#FFFFFF", lineHeight: 1.08, marginBottom: "16px" }}>
            Sii il primo a saperlo.
          </h2>
          <p style={{ fontSize: "16px", color: "#707070", lineHeight: 1.7 }}>
            Lascia la tua email. Quando MacroContext sarà disponibile,
            sarai il primo a ricevere l&apos;accesso.
          </p>
        </div>

        {/* Glass panel */}
        <div style={{
          position: "relative",
          background: "rgba(0,255,136,0.025)",
          border: "1px solid rgba(0,255,136,0.13)",
          backdropFilter: "blur(40px)", WebkitBackdropFilter: "blur(40px)",
          borderRadius: "24px",
          padding: "clamp(28px,5vw,48px) clamp(22px,4vw,44px)",
          animation: visible ? "glowPulse 5s ease-in-out infinite" : "none",
          opacity: visible ? 1 : 0,
          transform: visible ? "scale(1)" : "scale(0.96)",
          transition: "opacity 0.9s cubic-bezier(.16,1,.3,1) 0.15s, transform 0.9s cubic-bezier(.16,1,.3,1) 0.15s",
        }}>
          <Explosion show={explode} />

          {!submitted ? (
            <form onSubmit={handleSubmit(onSubmit)} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

              {/* Email */}
              <div>
                <label style={{ display: "block", fontSize: "12px", color: "#808080", marginBottom: "7px" }}>La tua email *</label>
                <input
                  {...register("email")} type="email" placeholder="nome@azienda.com" autoComplete="email"
                  style={{ ...fieldBase, borderColor: errors.email ? "#FF4444" : "rgba(255,255,255,0.1)" }}
                  onFocus={onFocus} onBlur={onBlur(!!errors.email)}
                />
                {errors.email && <p style={{ color: "#FF4444", fontSize: "12px", marginTop: "5px" }}>{errors.email.message}</p>}
              </div>

              {/* Role */}
              <div>
                <label style={{ display: "block", fontSize: "12px", color: "#808080", marginBottom: "7px" }}>
                  Ruolo <span style={{ color: "#404040" }}>(opzionale)</span>
                </label>
                <div style={{ position: "relative" }}>
                  <select
                    {...register("role")} defaultValue=""
                    style={{ ...fieldBase, cursor: "pointer", paddingRight: "40px", appearance: "none", WebkitAppearance: "none" }}
                    onFocus={onFocus} onBlur={onBlur(false)}
                  >
                    <option value="" disabled>Seleziona il tuo ruolo…</option>
                    {RUOLI.map(r => <option key={r} value={r} style={{ background: "#1A1A1A" }}>{r}</option>)}
                  </select>
                  <div aria-hidden="true" style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "#606060", fontSize: "12px" }}>▾</div>
                </div>
              </div>

              {/* Azienda */}
              <div>
                <label style={{ display: "block", fontSize: "12px", color: "#808080", marginBottom: "7px" }}>
                  Azienda <span style={{ color: "#404040" }}>(opzionale)</span>
                </label>
                <input {...register("azienda")} type="text" placeholder="Es. Moneyfarm, Trade Republic…" style={fieldBase} onFocus={onFocus} onBlur={onBlur(false)} />
              </div>

              {serverErr && <p style={{ color: "#FF4444", fontSize: "13px", textAlign: "center" }}>{serverErr}</p>}

              <button
                type="submit" disabled={isSubmitting}
                style={{
                  width: "100%", padding: "16px",
                  background: isSubmitting ? "rgba(0,255,136,0.5)" : "#00FF88",
                  color: "#0D0D0D", fontWeight: 700, fontSize: "15px",
                  border: "none", borderRadius: "10px",
                  cursor: isSubmitting ? "not-allowed" : "pointer",
                  transition: "background 0.2s, transform 0.1s",
                  fontFamily: "inherit", marginTop: "4px",
                }}
                onMouseEnter={e => { if (!isSubmitting) (e.currentTarget as HTMLButtonElement).style.background = "#00DD77"; }}
                onMouseLeave={e => { if (!isSubmitting) (e.currentTarget as HTMLButtonElement).style.background = "#00FF88"; }}
                onMouseDown={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(0.98)"; }}
                onMouseUp={e => { (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"; }}
              >
                {isSubmitting ? "Invio in corso…" : "Avvisami al lancio →"}
              </button>

              <p style={{ fontSize: "12px", color: "#404040", textAlign: "center", lineHeight: 1.55 }}>
                🔒 Nessuno spam. Nessuna cessione a terzi. Un solo avviso al lancio.
              </p>
            </form>

          ) : (
            <div style={{ textAlign: "center", padding: "16px 0", animation: "fadeUp 0.6s cubic-bezier(.16,1,.3,1) forwards" }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}><StarIcon /></div>
              <h3 style={{ fontSize: "26px", fontWeight: 700, color: "#FFFFFF", marginBottom: "12px" }}>Sei dentro.</h3>
              <p style={{ fontSize: "15px", color: "#707070", lineHeight: 1.7, marginBottom: "32px" }}>
                Ti contattiamo in 48h.<br />Nessun altro messaggio nel mezzo.
              </p>
              <p style={{ fontSize: "13px", color: "#505050", marginBottom: "16px" }}>Segui il build in public:</p>
              <div style={{ display: "flex", justifyContent: "center", gap: "10px", flexWrap: "wrap" }}>
                {SOCIAL.map(({ label, handle, href }) => (
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: "3px", padding: "10px 16px", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", textDecoration: "none", transition: "border-color 0.2s" }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(0,255,136,0.3)"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.08)"; }}
                  >
                    <span style={{ fontSize: "11px", color: "#606060" }}>{label}</span>
                    <span style={{ fontFamily: "var(--font-geist-mono),monospace", fontSize: "12px", color: "#00FF88" }}>{handle}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Social below form */}
        {!submitted && (
          <div style={{ marginTop: "56px", textAlign: "center", opacity: visible ? 1 : 0, transition: "opacity 0.7s ease 0.4s" }}>
            <p style={{ fontSize: "13px", color: "#454545", marginBottom: "16px" }}>Segui il build in public:</p>
            <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap" }}>
              {SOCIAL.map(({ label, handle, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  style={{ fontSize: "13px", color: "#505050", textDecoration: "none", fontFamily: "var(--font-geist-mono),monospace", transition: "color 0.2s" }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#00FF88"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#505050"; }}
                >
                  {label} {handle}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ maxWidth: "980px", margin: "80px auto 0", borderTop: "1px solid #181818", paddingTop: "32px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <span style={{ fontFamily: "var(--font-geist-mono),monospace", fontSize: "11px", color: "#2A2A2A", letterSpacing: "1px" }}>MACROCONTEXT</span>
        <span style={{ fontSize: "12px", color: "#2A2A2A" }}>© 2026 MacroContext · api@macrocontext.io</span>
      </div>
    </section>
  );
}
