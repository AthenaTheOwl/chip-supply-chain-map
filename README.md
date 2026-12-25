# Chip supply chain map

89 nodes, 211 edges, and 120 sources. Click a lithography node and the graph reminds you that a supply chain can fit on a screen only after you remove the panic.

**Live:** [chip-supply-chain-map.vercel.app](https://chip-supply-chain-map.vercel.app/)

![Graph overview](./public/screenshots/hero.png)

The December 8 update follows Vera Rubin NVL72 into two cloud offerings and AMD Helios into three reported customer workloads. The financial overlay gives each company’s quarterly Data Center revenue. Neither company disclosed product revenue for these racks.

## What you can do

Select Micron and switch on **HBM and CoWoS crunch**. Micron has fixed pricing and volumes for its 2027 HBM supply. Its custom HBM4E with NVIDIA is still in development. Follow the Apple edge for a different commitment: the partners expect the Virginia fab to start making modem memory in 2028. The watchlist export carries the HBM disclosure and its source. [Micron’s December 17 remarks, page 3](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf#page=3) · [Apple’s December 16 agreement](https://www.apple.com/newsroom/2026/12/micron-and-apple-expand-partnership-with-american-made-memory/)

The Micron record also shows how much of its future supply is under contract. Its December 18 filing puts remaining performance obligations at $172 billion on December 3, with about one-fourth expected as revenue over the next twelve months. That figure covers the whole company and rests on committed volumes and minimum pricing. The filing gives no HBM share and says the figure is not expected to indicate future revenue under these contracts. Its strategic customer agreements are take-or-pay, and customers’ deposits make up most of the $26.69 billion of contract liabilities. [Micron Form 10-Q, Note 13](https://www.sec.gov/Archives/edgar/data/723125/000072312526000044/mu-20261203.htm)

For substrate procurement, open the Ibiden or Unimicron edge to NVIDIA. The customer reserved capacity at both. The added capacity is scheduled to start at KF in Q2 2027 and at Ono in Q1 2028. Ibiden’s November 30 board approval of an Ono investment carries an FY2030 production target. [NVIDIA’s reservation announcement](https://nvidianews.nvidia.com/news/nvidia-and-supply-chain-partners-expand-capacity-to-accelerate-ai-infrastructure-buildout) · [Ibiden board notice](https://www.ibiden.com/ir/items/261130_koteshisan.pdf)

- Browse a hand-curated semiconductor dependency graph across foundries, fabless design, EDA/IP, equipment, materials, substrates, memory, packaging, hyperscalers, and industrial demand.
- Click a node to see dependencies, geography, lead times, chokepoint score, investor sensitivity records, and source IDs.
- Toggle eleven scenarios, including Taiwan capacity shock, packaging bottleneck, substrate shortage, equipment delay, export-control tightening, HBM and CoWoS stress, and AI accelerator demand growth.
- Build an investor watchlist from graph nodes, inspect aggregate exposure, and export a sourced JSON or markdown risk packet.

![Scenario toggle preview](./public/screenshots/scenario-active.gif)

## How it works

The graph is rendered with Cytoscape.js and the fcose layout extension. Each node carries a chokepoint score:

```text
centrality * geographic_concentration * substitutability * lead_time * scenario_multiplier
```

The score is normalized onto a 0-100 display scale after each scenario change. It is a decision-support heuristic. The four factors are documented in [docs/methodology.md](./docs/methodology.md) and recorded as DEC-MAP-003.

The export-controls scenario visually suppresses restricted equipment-to-China edges by rendering them as dashed lines at low opacity. The edge still exists. The warning light changes color.

## What to inspect first

Start with one known node, then turn on one scenario. The useful moment is the second click: a dependency that looked local becomes a geography problem, a lead-time problem, or a single-tool problem.

For the scoring formula, read [docs/methodology.md](./docs/methodology.md). For the places where the model admits defeat, read [docs/known-limitations.md](./docs/known-limitations.md). For scenario design, read [docs/scenario-design.md](./docs/scenario-design.md).

## Stack

React 18, Vite 5, TypeScript 5 strict, Cytoscape.js, cytoscape-fcose, cytoscape-popper, Tailwind 3, Zustand.

The scoring layer is plain TypeScript against the `GraphData` contract. The graph library can change without rewriting the chokepoint calculation.

## Local dev

```bash
npm.cmd install
npm.cmd run dev
npm.cmd run build
```

## Live demo

Live Vercel app: <https://chip-supply-chain-map.vercel.app/>

Vercel build settings:

```text
build command: npm run build
output directory: dist
```

## Data

- `src/data/nodes.csv` - 89 companies and platforms with high-level attributes.
- `src/data/edges.csv` - 210 directional dependencies.
- `src/data/financial_sensitivity.csv` - sourced public-company revenue, capex, backlog, and exposure records keyed by node and scenario.
- `src/data/sources.md` - 117 source IDs used by the CSV files.

Sources favor official annual reports, SEC and company pages, and industry reports from SIA, BCG, and SEMI. Some supplier-customer edges are public-claim heuristics where companies do not disclose exact volumes or customer mix.

## Governance

The repo runs the Cognitive Delivery Control Plane operating model: spec ledger, decisions, dreams, `.agents/`, `ops/`, and Python gate scripts.

- `specs/0001-cognitive-delivery-control-plane/` - the CDCP install.
- `decisions/` - map, financial-sensitivity, and watchlist decision records.
- `.agents/AGENTS.md` - the coding-agent contract.
- `ops/RELEASE_LEDGER.md` and `ops/RESET_LEDGER.md` - release and rollback audit trails.
- `scripts/` - spec, voice, decision, role, tool, policy, data-freshness, schema-cache, and dream gates.

The 180-day data-freshness gate is wired into `.github/workflows/stale-data.yml`.

A scheduled workflow, `.github/workflows/replay-freshness.yml`, replays the canonical sample twice a month and commits the dated replay record, so the reproducibility claim is re-checked on a fixed schedule instead of when someone remembers.

## Connects to

- `supplier-risk-rag-agent` for cited SEC risk text behind supply-chain exposure claims.
- `semiconductor-e2e-manufacturing-optimization` for wafer-sourcing stress tests below the graph.
- `ai-supply-chain-copilot-prd` for the exception workflow that would route graph findings into triage.

## What's intentionally absent

- Real-time data feeds.
- Live market data or earnings projections.
- A complete capacity model of the industry.
- Wafer-start, HBM-stack, CoWoS-line, or fab-utilization data at private granularity.

## Method update

[October method update: An alternate supplier is a path with qualification and timing](docs/substitution-feasibility.md).

## License

MIT for code. CC BY 4.0 for data and docs.
