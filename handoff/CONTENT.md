# Rust Rocket Content Documentation

Generated: 2025-10-27T15:00:00.000Z

## Table of Contents

- [Homepage](#homepage)
  - [Hero Section](#hero-section)
  - [Network Section](#network-section)
  - [Trading Flow Section](#trading-flow-section)
  - [Sniping Engine Section](#sniping-engine-section)
  - [Execution Profiles Section](#execution-profiles-section)
  - [Security Section](#security-section)
  - [FAQ Section](#faq-section)
  - [Referral Section](#referral-section)
- [DEX Pools Page](#dex-pools-page)
- [Methodology Page](#methodology-page)

---

## Homepage

**Route:** `/`

### Hero Section

**ID:** `hero`

#### Main Heading
**Rust Rocket** — Solana Telegram Trading Bot

#### Subheading
Non-custodial · high-speed routing · measured performance

#### Description
Trade Solana memecoins from Telegram with a non-custodial bot. High-speed routing, measured p50/p95 latency and same-block rates. Transparent percentage-only fees from 0.6%.

#### Key Features
- **Non-custodial MPC wallets** for maximum security
- **Measured execution speed** with p50/p95 metrics
- **Low-latency relay routing** via bloXroute and Jito
- **Percentage-only fees** from 0.6% to 1.5%
- **No monthly subscriptions** or hidden fees
- **Pay only per successful execution**
- **Same-block fill rate tracking**
- **Telegram-native interface**
- **Real-time speed metrics**
- **Transparent fee calculator**

[Button: Start Trading Now]

### Network Section

**ID:** `network`

#### Infrastructure
**Global Network Coverage**

Our trading infrastructure spans major financial hubs to minimize latency and maximize execution speed.

**Server Locations:**
- Frankfurt, Germany
- Amsterdam, Netherlands
- London, UK
- New York, USA
- Los Angeles, USA
- Tokyo, Japan

**Network Partners:**
- bloXroute
- Jito Labs

### Trading Flow Section

**ID:** `trading-flow`

#### How It Works
**Simple 3-Step Process**

1. **Connect Wallet** - Link your Solana wallet securely
2. **Choose Strategy** - Select execution profile or copy trade
3. **Trade Instantly** - Execute with measured performance

**Supported Wallets:**
- Phantom
- Solflare
- Backpack
- Any Solana-compatible wallet

### Sniping Engine Section

**ID:** `sniping-engine`

#### Advanced Features
**Intelligent Sniping Engine**

- **Pre-detection** of Pump.fun and Bonk.fun deployments
- **Pre-signed transactions** for instant execution
- **Risk filters** including honeypot and liquidity checks
- **Multi-path routing** for optimal execution

**Risk Management:**
- Honeypot detection
- Liquidity verification
- Slippage protection
- Position sizing limits

### Execution Profiles Section

**ID:** `execution-profiles`

#### Speed Tiers
**Choose Your Execution Speed**

| Profile | Fee | Description |
|---------|-----|-------------|
| Standard | 0.6% | Balanced execution for most trades |
| Priority | 0.9% | Higher priority in mempool |
| Fast Track | 1.2% | Optimized for speed-critical trades |
| Max Priority | 1.5% | Highest priority routing |

**No subscriptions** — you pay only on executed trades.

### Security Section

**ID:** `security`

#### Security Features
**Enterprise-Grade Security**

- **Non-custodial architecture** - You control your keys
- **MPC technology** - Advanced threshold cryptography
- **Multi-signature protection** - Enhanced security layers
- **Audit trails** - Complete transaction transparency

**Your funds are always safe:**
- Private keys never leave your device
- No seed phrase required
- SOC 2 Type II compliance
- Regular security audits

### FAQ Section

**ID:** `faq`

#### Frequently Asked Questions

**What is Rust Rocket?**
Rust Rocket is a non-custodial Solana trading bot for Telegram. It combines one-tap trading, copy-trading, and a low-latency sniping engine powered by our own gateways in Frankfurt, Amsterdam, London, New York, Los Angeles, and Tokyo.

**How does Rust Rocket work?**
Trades are executed through a relay-based, leader-aware routing system that connects directly to Solana validators. This minimizes network delay and enables same-block fills under typical conditions.

**How does Rust Rocket achieve low-latency execution?**
Rust Rocket co-locates in major metros and uses multi-path submission via regional + global relays (bloXroute/Jito). Measured p50 latency ≈ 700 ms and same-block fill rate ≥ 75 %.

**What is sniping and how does Rust Rocket handle it safely?**
Sniping means buying a token instantly at launch. Rust Rocket's Sniping Engine pre-detects Pump.fun and Bonk.fun deployments, pre-signs transactions, and applies risk filters like honeypot and liquidity checks before execution.

**Can I copy trade other wallets?**
Yes. You can follow any Solana wallet, mirror its trades instantly, and set limits such as allocation %, trade frequency, and stop-conditions to manage risk.

**How are fees charged?**
Fees range from 0.6 % to 1.5 %, depending on speed tier (Standard / Priority / Fast Track / Max Priority). There are no subscriptions — you pay only on executed trades.

**Is Rust Rocket custodial?**
No. It's completely non-custodial. Users retain full key control via MPC / policy wallets or external wallets. Rust Rocket never asks for a seed phrase.

**Where is Rust Rocket operated from?**
Rust Rocket International Ltd. operates from the Seychelles. Technical development is led by an independent, high-performance engineering firm based in Germany, ensuring world-class software quality, robust security, and clear legal separation from our operating entity.

**How can I buy SOL for trading?**
Rust Rocket integrates an optional on-ramp powered by MoonPay (geo-gated). It lets users purchase SOL directly to their self-custody wallets.

**What are the current performance metrics?**
Latest live metrics: p50 ≈ 700 ms, p95 ≈ 1.3 s, same-block ≥ 75 %. Metrics are updated every minute over a rolling 60-minute window and available as CSV or JSON export on the Speed page.

### Referral Section

**ID:** `referral`

#### Referral Program
**Earn Rewards by Referring Friends**

- **20% commission** on all trading fees from referred users
- **No limits** on earnings
- **Instant payouts** to your wallet
- **Track performance** in real-time

---

## DEX Pools Page

**Route:** `/dex-pools`

### Supported DEXs Overview

**ID:** `supported-dexs`

#### Main Heading
**DEX Pools & Liquidity**

#### Description
Real-time data from top Solana DEXs. Monitor volume, TVL, and performance metrics to optimize your trading strategy across Raydium, Meteora DLMM, and HumidiFi dark pools.

#### Supported DEXs
- **Raydium**: Leading AMM with concentrated liquidity and dynamic fees
  - Pair: SOL/USDC
  - 24h Volume: $200M+
  - TVL: $50M
  - Fees: 0.25%
  - Contract: 58oQChx4yWmvKdwLLZzBi4ChoCc2fqCUWBkwU2nsLWns
- **Meteora**: Dynamic liquidity market maker with anti-sniper protection
  - Pair: DLMM MEME/SOL
  - 24h Volume: $150M+
  - TVL: $35M
  - Fees: 0.15%
- **HumidiFi**: Private liquidity pools for institutional-grade trading
  - Pair: Dark Pool
  - 24h Volume: $75M+
  - TVL: $25M
  - Fees: 0.1%

### Live Performance Metrics

**ID:** `live-metrics`

#### Features
- Real-time pool data updates every 60 seconds
- Interactive table with sortable columns
- Copy-to-clipboard functionality for contract addresses
- Volume change indicators with trending icons
- Status badges for active/inactive pools

#### Metrics Tracked
- 24h Volume with percentage changes
- Total Value Locked (TVL)
- Contract addresses (clickable for copying)
- Fee structures
- Pool status indicators

### Why DEX Integration Matters

**ID:** `dex-integration-benefits`

#### Key Advantages
- **Raydium**: Highest liquidity and volume for major pairs like SOL/USDC
- **Meteora DLMM**: Dynamic fees and anti-sniper protection for fair launches
- **HumidiFi**: Dark pools for institutional trading with reduced slippage

#### Call to Action
"Ready to Trade on These DEXs? Connect your wallet and start trading with Rust Rocket's high-speed execution across all supported DEXs."

---

## Methodology Page

**Route:** `/methodology`

### Performance Measurement

**How We Measure Speed**

Our performance metrics are calculated using industry-standard methodologies:

- **p50 latency**: Median execution time
- **p95 latency**: 95th percentile execution time
- **Same-block rate**: Percentage of transactions executed in the same block
- **Rolling window**: 60-minute measurement period

**Measurement Infrastructure:**
- Direct validator connections
- Multiple geographic locations
- Redundant monitoring systems
- Real-time data processing

### Transparency Commitment

**Complete Measurement Transparency**

All metrics are:
- **Publicly available** via our API
- **Real-time updated** every minute
- **Exportable** in CSV and JSON formats
- **Independently verifiable** by third parties

**No Hidden Metrics**
We only report what we can measure accurately and consistently.
