<div align="center">

# MacroContext

**Macro-Conditional Risk API for Retail Fintech**

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![API Status](https://img.shields.io/badge/API-Beta-orange.svg)](https://macrocontext.vercel.app)
[![Latency](https://img.shields.io/badge/Latency-%3C200ms-brightgreen.svg)](#performance)
[![Uptime](https://img.shields.io/badge/Uptime-99.9%25-brightgreen.svg)](#sla)

[Website](https://macrocontext.vercel.app) · [Join Beta](https://macrocontext.vercel.app/#waitlist) · [Contact](mailto:api@macrocontext.io)

</div>

---

## What is MacroContext?

MacroContext is a **macro-conditional risk API** that turns 15 raw macro data nodes into a single, actionable regime signal — delivered as JSON in under 200ms.

Retail fintech and wealthtech platforms use MacroContext to:

- **Reduce churn** by giving users context during volatile markets instead of confusion
- **Automate contextual push notifications** that change tone based on the current macro regime
- **Skip months of data engineering** — integrate in under one hour

```json
{
  "regime": "HIGH_VOLATILITY",
  "confidence": 0.87,
  "score": 87,
  "signals": {
    "vix":          { "value": "elevated",     "z_score": 2.3 },
    "yield_spread": { "value": "compressing",  "z_score": -1.4 },
    "spx_momentum": { "value": "negative",     "z_score": -1.8 },
    "dxy":          { "value": "strengthening","z_score": 1.1 }
  },
  "recommendation": "show_volatility_context_banner",
  "timestamp": "2026-06-25T14:32:01.482Z"
}
```

---

## Macro Nodes Processed

MacroContext aggregates and normalises 15 macro signals in real time:

| Node | Description | Type |
|---|---|---|
| `VIX` | CBOE Volatility Index | Risk |
| `MOVE_IDX` | Bond market volatility (Merrill Lynch) | Risk |
| `HY_SPREADS` | High-yield credit spreads | Risk |
| `IG_SPREADS` | Investment-grade credit spreads | Risk |
| `YIELD_10Y` | 10-year US Treasury yield | Rates |
| `YIELD_2Y` | 2-year US Treasury yield | Rates |
| `FED_FUTURES` | Fed Funds implied rate expectations | Rates |
| `TLT` | iShares 20+ Year Treasury ETF momentum | Rates |
| `DXY` | US Dollar Index | Currency |
| `GOLD` | Gold spot price momentum | Haven |
| `SPX_MOM` | S&P 500 momentum | Equity |
| `NDX_MOM` | NASDAQ 100 momentum | Equity |
| `EARN_REV` | Earnings revision breadth | Equity |
| `PMI` | Composite Purchasing Managers Index | Macro |
| `CPI_SURP` | CPI surprise index | Macro |

---

## Detectable Regimes

| Regime | Description | Typical UX Action |
|---|---|---|
| `HIGH_VOLATILITY` | Elevated fear, cross-asset stress | Show reassuring context banner |
| `RISK_ON` | Appetite for risk assets, low vol | Highlight performance, upsell |
| `RISK_OFF` | Flight to safety, risk aversion | Defensive messaging, education |
| `STAGFLATION` | High inflation + slowing growth | Alert-style communication |
| `NEUTRAL` | No dominant regime signal | Standard UX, no intervention |

---

## Quickstart

### 1. Get your API key

Join the [beta waitlist](https://macrocontext.vercel.app/#waitlist). You'll receive your API key within 48 hours.

### 2. Make your first request

```bash
curl -X GET https://api.macrocontext.io/v1/regime \
  -H "Authorization: Bearer $MACROCONTEXT_API_KEY" \
  -H "Accept: application/json"
```

**Response:**

```json
{
  "regime": "HIGH_VOLATILITY",
  "confidence": 0.87,
  "score": 87,
  "signals": {
    "vix":          { "value": "elevated",     "z_score": 2.3  },
    "yield_spread": { "value": "compressing",  "z_score": -1.4 },
    "spx_momentum": { "value": "negative",     "z_score": -1.8 },
    "dxy":          { "value": "strengthening","z_score": 1.1  }
  },
  "recommendation": "show_volatility_context_banner",
  "timestamp": "2026-06-25T14:32:01.482Z"
}
```

---

## API Reference

### Base URL

```
https://api.macrocontext.io/v1
```

### Authentication

All requests require a Bearer token in the `Authorization` header:

```
Authorization: Bearer <your_api_key>
```

---

### `GET /regime`

Returns the current macro regime with confidence score and contributing signals.

**Parameters**

| Param | Type | Default | Description |
|---|---|---|---|
| `signals` | `boolean` | `true` | Include individual signal breakdown |
| `recommendation` | `boolean` | `true` | Include UX recommendation string |

**Example**

```bash
curl https://api.macrocontext.io/v1/regime \
  -H "Authorization: Bearer $API_KEY"
```

**Response `200 OK`**

```json
{
  "regime": "RISK_OFF",
  "confidence": 0.74,
  "score": 74,
  "signals": {
    "vix":          { "value": "elevated",    "z_score": 1.8  },
    "tlt":          { "value": "bid",         "z_score": 1.4  },
    "gold":         { "value": "bid",         "z_score": 1.2  },
    "spx_momentum": { "value": "negative",    "z_score": -1.3 },
    "hy_spreads":   { "value": "widening",    "z_score": 1.6  }
  },
  "recommendation": "use_defensive_messaging",
  "timestamp": "2026-06-25T14:32:01.482Z"
}
```

---

### `GET /regime/history`

Returns regime history for a given time window.

**Parameters**

| Param | Type | Default | Description |
|---|---|---|---|
| `from` | `ISO 8601` | 30 days ago | Start date |
| `to` | `ISO 8601` | now | End date |
| `resolution` | `1h` \| `4h` \| `1d` | `1d` | Data resolution |

**Example**

```bash
curl "https://api.macrocontext.io/v1/regime/history?from=2026-06-01&resolution=1d" \
  -H "Authorization: Bearer $API_KEY"
```

**Response `200 OK`**

```json
{
  "resolution": "1d",
  "data": [
    { "timestamp": "2026-06-01T00:00:00Z", "regime": "NEUTRAL",        "score": 51 },
    { "timestamp": "2026-06-02T00:00:00Z", "regime": "RISK_ON",        "score": 68 },
    { "timestamp": "2026-06-03T00:00:00Z", "regime": "HIGH_VOLATILITY","score": 83 }
  ]
}
```

---

### `GET /signals`

Returns the full breakdown of all 15 macro nodes with raw and normalised values.

**Example**

```bash
curl https://api.macrocontext.io/v1/signals \
  -H "Authorization: Bearer $API_KEY"
```

**Response `200 OK`**

```json
{
  "timestamp": "2026-06-25T14:32:01.482Z",
  "nodes": {
    "vix":       { "raw": 28.4,  "z_score": 2.3,  "state": "elevated"     },
    "move_idx":  { "raw": 112.1, "z_score": 1.9,  "state": "elevated"     },
    "yield_10y": { "raw": 4.38,  "z_score": 0.4,  "state": "neutral"      },
    "yield_2y":  { "raw": 4.71,  "z_score": 0.6,  "state": "neutral"      },
    "dxy":       { "raw": 103.2, "z_score": 1.1,  "state": "strengthening"},
    "spx_mom":   { "raw": -0.03, "z_score": -1.8, "state": "negative"     },
    "gold":      { "raw": 2341,  "z_score": 0.9,  "state": "bid"          }
  }
}
```

---

### `GET /health`

Returns API health status. No authentication required.

```bash
curl https://api.macrocontext.io/v1/health
```

```json
{ "status": "ok", "latency_ms": 181, "version": "1.0.0" }
```

---

### Error Codes

| Code | Meaning |
|---|---|
| `400` | Bad request — invalid parameters |
| `401` | Unauthorized — missing or invalid API key |
| `429` | Rate limit exceeded |
| `500` | Internal server error |

```json
{
  "error": "unauthorized",
  "message": "Invalid or missing API key.",
  "docs": "https://api.macrocontext.io/docs"
}
```

---

## Code Examples

### Python

```python
import os
import requests

API_KEY = os.environ["MACROCONTEXT_API_KEY"]
BASE_URL = "https://api.macrocontext.io/v1"

headers = {"Authorization": f"Bearer {API_KEY}"}

def get_regime():
    response = requests.get(f"{BASE_URL}/regime", headers=headers)
    response.raise_for_status()
    return response.json()

def get_history(from_date: str, resolution: str = "1d"):
    params = {"from": from_date, "resolution": resolution}
    response = requests.get(f"{BASE_URL}/regime/history", headers=headers, params=params)
    response.raise_for_status()
    return response.json()

# --- Example usage ---

regime = get_regime()
print(f"Current regime: {regime['regime']} (confidence: {regime['confidence']:.0%})")
# → Current regime: HIGH_VOLATILITY (confidence: 87%)

# Adapt your UX based on regime
if regime["regime"] == "HIGH_VOLATILITY":
    show_context_banner(
        title="Mercato in alta volatilità",
        body="Il calo attuale è nella norma per questo ciclo. Nessuna azione necessaria."
    )
elif regime["regime"] == "RISK_OFF":
    send_push_notification(
        title="Regime difensivo attivo",
        body="I tuoi asset obbligazionari stanno performando meglio del mercato."
    )
```

---

### JavaScript / Node.js

```javascript
const API_KEY = process.env.MACROCONTEXT_API_KEY;
const BASE_URL = "https://api.macrocontext.io/v1";

const headers = {
  "Authorization": `Bearer ${API_KEY}`,
  "Accept": "application/json",
};

async function getRegime() {
  const res = await fetch(`${BASE_URL}/regime`, { headers });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

async function getHistory({ from, resolution = "1d" } = {}) {
  const params = new URLSearchParams({ from, resolution });
  const res = await fetch(`${BASE_URL}/regime/history?${params}`, { headers });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

// --- Example usage ---

const regime = await getRegime();
console.log(`Regime: ${regime.regime} — Score: ${regime.score}/100`);
// → Regime: HIGH_VOLATILITY — Score: 87/100

// React Native / mobile push notification example
if (regime.regime !== "NEUTRAL") {
  await pushNotification({
    title: getNotificationTitle(regime.regime),
    body: regime.recommendation,
    data: { regime: regime.regime, score: regime.score },
  });
}

function getNotificationTitle(regime) {
  const titles = {
    HIGH_VOLATILITY: "📊 Mercato volatile — tutto nella norma",
    RISK_ON:         "📈 Mercati in risk-on",
    RISK_OFF:        "🛡️ Regime difensivo attivo",
    STAGFLATION:     "⚠️ Pressioni stagflazionistiche",
    NEUTRAL:         null,
  };
  return titles[regime];
}
```

---

### Next.js / React (API Route Integration)

```typescript
// app/api/macro-banner/route.ts
import { NextResponse } from "next/server";

const MACRO_API = "https://api.macrocontext.io/v1";

export async function GET() {
  const res = await fetch(`${MACRO_API}/regime`, {
    headers: { Authorization: `Bearer ${process.env.MACROCONTEXT_API_KEY}` },
    next: { revalidate: 300 }, // Cache for 5 minutes
  });

  if (!res.ok) return NextResponse.json({ regime: "NEUTRAL" });

  const data = await res.json();
  return NextResponse.json({
    regime: data.regime,
    score:  data.score,
    showBanner: data.regime !== "NEUTRAL" && data.confidence > 0.65,
  });
}
```

```tsx
// components/MacroBanner.tsx
"use client";

import { useEffect, useState } from "react";

const BANNER_COPY = {
  HIGH_VOLATILITY: {
    label: "REGIME: HIGH_VOLATILITY",
    text:  "La volatilità attuale è nella norma per questo ciclo. Nessuna azione necessaria.",
    color: "#FF4444",
  },
  RISK_OFF: {
    label: "REGIME: RISK_OFF",
    text:  "I tuoi asset bond stanno sovraperformando l'azionario.",
    color: "#FFB347",
  },
  RISK_ON: {
    label: "REGIME: RISK_ON",
    text:  "Condizioni favorevoli agli asset rischiosi.",
    color: "#00FF88",
  },
};

export default function MacroBanner() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("/api/macro-banner")
      .then(r => r.json())
      .then(setData);
  }, []);

  if (!data?.showBanner) return null;
  const copy = BANNER_COPY[data.regime];
  if (!copy) return null;

  return (
    <div style={{
      background: `${copy.color}14`,
      border: `1px solid ${copy.color}44`,
      borderRadius: 8, padding: "10px 16px",
    }}>
      <p style={{ fontSize: 10, color: copy.color, fontFamily: "monospace" }}>
        {copy.label}
      </p>
      <p style={{ fontSize: 13, color: "#A0A0A0" }}>{copy.text}</p>
    </div>
  );
}
```

---

## Performance

| Metric | Value |
|---|---|
| Average API latency | **181ms** |
| Macro nodes processed | **15** |
| Detectable regimes | **5** |
| Uptime target (SLA) | **99.9%** |
| Supported regions | US East, EU West (coming soon) |

---

## Rate Limits

| Plan | Requests/min | Requests/day |
|---|---|---|
| Free (beta) | 10 | 500 |
| Starter | 60 | 10,000 |
| Pro | 300 | 100,000 |
| Enterprise | Custom | Custom |

---

## Running the Website Locally

This repository contains the MacroContext waitlist website, built with Next.js 16 + React Three Fiber.

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Installation

```bash
git clone https://github.com/macro-context/macrocontext.git
cd macrocontext
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
npm start
```

### Environment Variables

Create a `.env.local` file:

```env
# Optional — for local waitlist persistence
DATA_DIR=./data
```

### Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| 3D Graphics | React Three Fiber + Three.js 0.184 |
| Post-processing | @react-three/postprocessing |
| Forms | React Hook Form + Zod |
| Deployment | Vercel |
| Font | Geist Sans + Geist Mono |

---

## Roadmap

- [x] Waitlist landing page
- [x] Core regime detection engine (5 regimes, 15 nodes)
- [x] REST API v1 (regime, history, signals)
- [ ] Webhook support (regime shift events)
- [ ] SDKs: Python, Node.js, Swift
- [ ] EU-hosted inference node (GDPR)
- [ ] Regime backtesting endpoint
- [ ] Dashboard for API analytics
- [ ] Enterprise SSO

---

## Contributing

MacroContext is currently in **private beta**. Contributions are not open yet, but we welcome:

- Bug reports via [GitHub Issues](https://github.com/macro-context/macrocontext/issues)
- Feature requests via [email](mailto:api@macrocontext.io)
- Integration showcases — open a PR to add yours to this README

---

## Contact

| Channel | Link |
|---|---|
| Website | [macrocontext.vercel.app](https://macrocontext.vercel.app) |
| API email | api@macrocontext.io |
| Instagram | [@anna.borioni](https://instagram.com/anna.borioni) |
| TikTok | [@.annaborioni](https://tiktok.com/@.annaborioni) |
| X / Twitter | [@_annaborioni](https://x.com/_annaborioni) |

---

## License

```
MIT License

Copyright (c) 2026 MacroContext

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<div align="center">

Built with ☕ in Italy · © 2026 MacroContext

</div>
