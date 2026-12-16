<p align="center"><img src=".github/assets/readme-hero.svg" alt="Abstract orbital artwork for ANEVUM" width="100%" /></p>

# ANEVUM Web

ANEVUM is an independent family creative studio for original stories, worlds, and interactive projects. This repository contains the studio’s web source, along with earlier educational experiments and web infrastructure.

[Public website](https://anevum.com) · [Pull requests](https://github.com/devonalanakins/anevum-web/pulls) · [Public project index](https://github.com/devonalanakins/anevum)

## Development and archive

| Track | Where to look | Source status |
| --- | --- | --- |
| Original works and studio homepage | [Creative studio PR](https://github.com/devonalanakins/anevum-web/pull/817) | Draft homepage organized around fiction and an encyclopedia of original worlds. |
| Open Institute | [Open Institute PR](https://github.com/devonalanakins/anevum-web/pull/816) | Protected, non-accredited education prototype in review. |
| Bonsai Living Atlas | [Living Atlas PR](https://github.com/devonalanakins/anevum-web/pull/815) | Isolated bonsai journal and specimen archive prototype in review. |
| Integrated web and Command | Repository default branch | Earlier web architecture preserved in source. |

## Open source

The code and documentation in this repository are licensed under the [Apache License 2.0](LICENSE). ANEVUM names, subsystem names, logos, marks, icons, and product branding are not licensed as trademarks. Security-sensitive findings should be reported privately rather than opened as public issues.

This repository is intentionally the public web surface. Private credentials, broker secrets, authenticated operator data, and non-public execution state do not belong here.

## Legacy integrated route architecture (source-level; verify live release separately)

- `/` — legacy integrated homepage source
- `/products` — canonical public product registry
- `/feed` — releases, Field Notes, public-safe runtime events, and research decisions
- `/field-notes` — public build / research journal
- `/about` — ANEVUM and founder context
- `/resume` — professional résumé
- `/products/rhen` — RHEN product hub
- `/products/rhen/evidence` — RHEN public-safe evidence
- `/products/rhen/architecture` — RHEN architecture and authority boundaries
- `/products/rhen/releases` — RHEN release history
- `/command` — protected operator surface
- `/command/public` — operator view of the public projection / truth boundary

The legacy source defines redirects for earlier `/live`, `/research`, `/architecture` and `/releases` URLs. The deployed routing and actual owners must be checked separately.

RHEN is a separate financial systems research project, with its own repository and operational boundaries; it is not the primary identity of Anevum's creative studio. IREN, GRAEN, VELUM and NOSTRA are internal RHEN research responsibilities, not standalone public creative-studio products.

## Historical financial-system evidence boundary

The older integrated RHEN financial-research source used the `PUBLIC-PERFORMANCE-v1` public projection contract. Historical public-safe views were limited to sanitized runtime state, aggregate percentage performance/drawdown, activity, research methodology and release evidence. This is not an active ANEVUM Open Institute feature or an investment-performance claim.

Public views must **not** expose:

- raw account equity, cash, buying power, deposits, or withdrawals
- open positions or orders
- traded symbols, prices, quantities, or fills
- individual trade history or dollar P&L
- exact entry/exit rules
- quality scores, thresholds, risk limits, or reproducible strategy parameters
- broker credentials, tokens, or private database records

Live results remain separate from replay, backtest, development, and research evidence. CI continues to enforce the public/private data contract.

## Operator — `/command`

The legacy code includes a protected Command interface for operator telemetry and controls. Its source-level security design uses Cloudflare Access assertions and Worker checks; these are **not proof of the current production configuration or of a newly approved Institute/Atlas operator service**.

Existing Command routes and public/private projection contracts must remain isolated during any future public-site transition.

## Stack

- React 19 + TypeScript
- Vite
- Cloudflare Workers / static assets
- Cloudflare Access for Command identity
- RHEN compute and deployment are independently owned; older integration notes do not establish the current hosting provider
- GitHub Actions verification; release ownership is documented separately

## Commands

```bash
npm install
npm run check
npm run build
npm run dev
```

## Deployment

The legacy `.github/workflows/deploy-production.yml` deliberately refuses to deploy. Do not re-enable it or assume a merge to `main` releases the current ANEVUM website. Verify the actual production source, Worker routing, bindings and rollback procedure before any release. Independent applications retain their existing deployment ownership until explicitly transferred.

Pull requests targeting `main` run `.github/workflows/anevum-verify.yml`; consult the exact run for its results and any scoped preview or browser checks. A passing check does not by itself authorize a production release.
