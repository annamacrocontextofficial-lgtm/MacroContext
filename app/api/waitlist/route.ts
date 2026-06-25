import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  email:   z.string().email(),
  role:    z.string().optional(),
  azienda: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body   = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Dati non validi" }, { status: 400 });
    }

    const { email, role, azienda } = parsed.data;
    const entry = {
      email,
      role:    role    || "",
      azienda: azienda || "",
      timestamp: new Date().toISOString(),
    };

    // Always log — visible in Vercel Function Logs dashboard
    console.log("WAITLIST_SIGNUP:" + JSON.stringify(entry));

    // Try file-based persistence (works locally, fails silently on Vercel)
    try {
      const fs   = await import("fs");
      const path = await import("path");
      const DATA_FILE = path.join(process.cwd(), "data", "waitlist.json");

      let existing: Array<Record<string, unknown>> = [];
      if (fs.existsSync(DATA_FILE)) {
        existing = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
      }

      if (!existing.some((e) => e.email === email)) {
        const updated = [...existing, entry];
        const dir = path.dirname(DATA_FILE);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(DATA_FILE, JSON.stringify(updated, null, 2));
      }
    } catch {
      // Read-only filesystem (Vercel production) — submission captured in logs above
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Errore server" }, { status: 500 });
  }
}
