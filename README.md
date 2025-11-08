# Rust Rocket - Solana Telegram Trading Bot

Marketing-Landing-Page für Rust Rocket, einen hochperformanten, non-custodial Solana Trading Bot für Telegram.

## Features

- ⚡ **High-Speed Execution**: Gemessene p50/p95 Latenz mit Same-Block Fill Rates
- 🔒 **Non-Custodial**: MPC Wallets für maximale Sicherheit
- 📊 **Live Metrics**: Echtzeit-Performance-Tracking und Transparenz
- 🌐 **Multi-DEX Support**: Raydium, Meteora DLMM, Jupiter Prediction Markets
- 💰 **Percentage-Only Fees**: 0.6% bis 1.5% pro erfolgreichem Trade, keine monatlichen Gebühren
- 📱 **Telegram Native**: Nahtlose Trading-Erfahrung in Telegram

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19, Tailwind CSS 4, shadcn/ui
- **Animationen**: Framer Motion
- **Daten-Fetching**: SWR
- **Validierung**: Zod
- **TypeScript**: Vollständig typisiert
- **Analytics**: Vercel Analytics

## Projektstruktur

```
rust-rocket-marketing/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes (Metrics)
│   ├── dex-pools/         # DEX Pool Übersicht
│   ├── legal/             # Legal Pages
│   ├── methodology/       # Methodik
│   └── page.tsx           # Homepage
├── components/            # React Komponenten
│   ├── ui/               # Basis UI-Komponenten (shadcn/ui)
│   ├── header.tsx        # Header-Komponente
│   ├── hero-section.tsx  # Hero Section
│   ├── network-section.tsx # Network Section
│   └── ...               # Weitere Sections
├── lib/                   # Utilities
│   ├── analytics.ts      # Analytics-Funktionen
│   ├── config.ts         # App-Konfiguration
│   ├── utils.ts          # Helper-Funktionen
│   └── validation.ts     # Validierungs-Schemas
└── public/               # Statische Assets
```

## Installation & Development

### Voraussetzungen

- Node.js 18+
- npm oder yarn

### Setup

```bash
# Dependencies installieren
npm install

# Development Server starten
npm run dev
```

Server läuft auf: http://localhost:3000

### Verfügbare Scripts

```bash
npm run dev        # Development Server (Port 3000)
npm run build      # Production Build erstellen
npm run start      # Production Server starten
npm run typecheck  # TypeScript Type-Check
npm run analyze    # Bundle-Analyse
```

## API Endpoints

### Metrics API

- `GET /api/metrics/summary` - Performance Metriken (p50, p95, Same-Block Rate)
- `GET /api/metrics` - Vollständige Metriken-Dokumentation
- `GET /api/metrics/export` - CSV Export der Metriken

Beispiel Response:

```json
{
  "p50": 810,
  "p95": 1290,
  "sameBlockRate": 92,
  "sampleSize": 130,
  "window": "60min",
  "timestamp": 1762594278619,
  "status": "ok"
}
```

## Performance Metriken

Alle Performance-Claims sind durch Live-Metriken belegt:

- **p50 Latency**: Median Execution Time ≈ 700-900ms
- **p95 Latency**: 95. Perzentil ≤ 1.3s
- **Same-Block Fill Rate**: ≥ 75% der Trades im selben Block bestätigt

Metriken werden in Echtzeit gesammelt und jede Minute über ein rollendes 60-Minuten-Fenster aktualisiert.

## DEX Pool Integration

Unterstützte DEX Pools:

- **Raydium**: AMM mit hoher Liquidität
- **Meteora DLMM**: Dynamic Liquidity Market Maker
- **Jupiter Prediction Markets**: Event-basiertes Trading (Kalshi Integration)

Details unter: `/dex-pools`

## Deployment

Das Projekt ist deployment-ready für:

- Vercel (empfohlen)
- Netlify
- Jeden Node.js-Host

### Vercel Deployment

```bash
npm run build
# Push to GitHub und verbinde mit Vercel
```

## Sicherheit

- SOC2 Compliant
- Non-custodial MPC Wallet Architektur
- Content Security Policy (CSP) Headers
- End-to-End Verschlüsselung
- Keine Private Key Speicherung

## Legal & Compliance

Alle Legal-Seiten verfügbar unter `/legal/`:

- Terms of Service
- Privacy Policy
- Disclaimer
- Risk Disclosure

## Disclaimer

Performance variiert mit Netzwerkbedingungen, Slot-Timing und Priority-Fee-Einstellungen. Keine Garantien. Dies ist keine Finanzberatung.

## Support

- Telegram: [@rustrocket](https://t.me/rustrocket)
- Twitter: [@rustrocket](https://twitter.com/rustrocket)

---

**Rust Rocket International Ltd.** · Seychelles
