# Rust Rocket - Solana Telegram Trading Bot

High-speed, non-custodial Solana memecoin trading directly from Telegram with transparent performance metrics.

## Features

- ⚡ **High-Speed Execution**: Measured p50/p95 latency with same-block fill rates
- 🔒 **Non-Custodial**: MPC wallets for maximum security
- 📊 **Live Metrics**: Real-time performance tracking and transparency
- 🌐 **Multi-DEX Support**: Raydium, Meteora DLMM, and HumidiFi integration
- 💰 **Percentage-Only Fees**: 0.6% to 1.5% per successful trade, no monthly fees
- 📱 **Telegram Native**: Seamless trading experience in Telegram

## DEX Integration

Rust Rocket supports multiple Solana DEXs for optimal liquidity and execution:

- **Raydium**: Leading AMM with $500M+ daily volume
- **Meteora DLMM**: Dynamic liquidity with anti-sniper protection
- **HumidiFi**: Dark pools for institutional-grade trading

### DEX Pool Monitoring

Monitor live DEX pool data including:
- Real-time volume and TVL
- Performance metrics
- Contract addresses
- Fee structures

## Development

### Setup

```bash
npm install
npm run dev
```

### DEX Updates Workflow

To update DEX integrations and pool data:

```bash
# 1. Update DEX pool data (requires web_search for latest trends)
npm run update-dex

# 2. Test the updated integration
npm run build
npm run handoff:all

# 3. Validate performance metrics
npm run lh:desktop
npm run lh:mobile
npm run audit:a11y

# 4. Deploy with DEX updates
npm run deploy
```

### Scripts

- `npm run handoff:all` - Complete audit and handoff generation
- `npm run update-dex` - Update DEX pool data and metrics
- `npm run lh:desktop` - Desktop Lighthouse performance audit
- `npm run lh:mobile` - Mobile Lighthouse performance audit
- `npm run audit:a11y` - Accessibility audit

## Performance Metrics

All performance claims are backed by live metrics:

- **p50 Latency**: Median execution time ≤ 750ms
- **p95 Latency**: 95th percentile ≤ 1.3s
- **Same-Block Fill Rate**: ≥ 75% of trades confirmed in the same block

Metrics are collected in real-time and updated every 60 seconds.

## Security

- SOC2 Compliant
- Non-custodial MPC wallet architecture
- End-to-end encryption
- No private key storage

## License

MIT License - see LICENSE file for details.

## Disclaimer

Performance varies with network conditions, slot timing, and priority-fee settings. No guarantees. Nothing herein is financial advice.
