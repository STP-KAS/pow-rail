# Testnet 14 Audit and Three-Host Verification, 27 December 2026

**Experimental. Not advice. Not a company deployment.** The banner is [the disclaimer](../DISCLAIMER.md). No company studied in this repository (SpaceX, Tesla, xAI, X, Neuralink, The Boring Company, Keyence, or Odoo SA) uses or endorses Kaspa.

**Standing Rules:** [STP-KAS/tn-master docs/STANDING-RULES.md](https://github.com/STP-KAS/tn-master/blob/main/docs/STANDING-RULES.md). Testnet 14 only. A testnet never becomes mainnet. Kaspa Dollar was not minted. vProgs were not invoked.

This page records the independent Grok Bot (`TN10 ops`) audit of working branch `study/tn14-branch-sims-2026-12-27`, re-running [code/sim/tn14-workloads.mjs](../code/sim/tn14-workloads.mjs) on Linux, auditing the CLTV lock-time vault and `getCurrentBlockColor` behavior, and executing a synchronized three-host verification wave (Linux host, desktop gaming PC, and Mini PC) with triple-node Evidence A.

## 1. Encoder and runner code audit

- **`code/kaspa-seal`:** `cargo test --offline` passed `17/17` unit tests on Linux (`0` failed, `0` ignored), verifying the 81-byte `pow-rail/seal` v1 layout, BLAKE3 keyed payload digest vectors, and study branch labels `16` (Keyence) and `17` (Odoo).
- **Four tooling bugs caught in `code/sim/tn14-workloads.mjs` (Rule 8):**
  1. `diskFree()` hardcoded Windows PowerShell (`Get-PSDrive -Name C`), failing on Linux. Fixed to use cross-platform `fs.statfsSync`.
  2. `sealEncoder()` hardcoded `seal-file.exe`, failing on Linux where Cargo builds `seal-file`. Fixed using `process.platform === "win32"`.
  3. `lockAt` was computed as `startDaa + 120` before the seal and payment waves ran, so by the time `lockTx` executed the lock had already elapsed (`waitedMs: 0`). In addition, `while (now < lockAt)` had an off-by-one boundary condition: Kaspa finality requires strict inequality (`tx.lockTime < virtualDaaScore`), so submitting at `now === lockAt` rejects with `transaction input #0 is not finalized`. Fixed to wait until `now > lockAt + 2n`.
  4. `getCurrentBlockColor` queried the live unmerged `sink` tip, which has no merger block yet and therefore returns `Block [id] doesn't have any merger block`. Waiting `3 s` for subsequent virtual-chain blocks to merge that exact hash resolves `getCurrentBlockColor` to `blue: true`.

## 2. Linux re-run of `code/sim/tn14-workloads.mjs`

Executed on a synced Linux `kaspad` node (`2.3.0-tn14.1`, `testnet-14`, `utxoindex: true`, disk headroom well above 15 GB). Window: `2026-12-27T08:22:55.053Z` to `2026-12-27T08:23:21.596Z` (`09:22:55–09:23:21 CET`), virtual DAA `1,625,741` to `1,625,952`, `106` isolated addresses (`0` overlap), `1` funding split.

| Check | Result | Notes |
| --- | --- | --- |
| Seals (18 branch rows) | `305 / 305` mined | Mass `1,705`, fee `170,500` sompi (`0.00170500 tKAS`) at `100` sompi/gram |
| Native payments (17 labels; Neuralink `0`) | `17 / 17` mined | Mass `3,169`, fee `316,900` sompi (`0.00316900 tKAS`); latency `p50 2,113 ms`, `max 2,119 ms`, DAA delta `17` |
| Draft-labeled payments (`native-tKAS`, `minted: false`) | `17 / 17` mined | Native tKAS carrying an 81-byte disclaimer seal; nothing minted |
| Mixed batch (24 zero-sig P2SH + 15 canaries) | `39 / 39` mined | `0` missing, `0` removed chain blocks, `0` coinbase-marker failures across `7` blocks |
| Hash-form witness (`getTransactionsByAcceptingBlock`) | `5 / 5` verified | `payload81MagicOk: 5`, `pruned: false`, `0` misses inside pruning window |
| Committed `lockTx` CLTV (two-push shape) | Early rejected; after accepted & mined | Early (`lockTime = 0`): `Unsatisfied lock time`. After: **mass `1,675`, fee `167,500` sompi (`0.00167500 tKAS`) at `100` sompi/gram**, `mined: true` |
| Node stability | `syncedAfter: true`, `crashes: 0` | Mempool `32,747` before, `32,649` after; priority fee estimate `362` sompi/gram, yet `100` sompi/gram confirmed `100%` (ready frontier unsaturated) |

### Independent closed-lock CLTV and block-color verification

To verify a genuinely closed lock (`now < lockAt`, `waitedMs > 0`) and resolve the `getCurrentBlockColor` flag, an independent audit script ran immediately afterward on the same Linux `2.3.0-tn14.1` node:

- **Block color (`getCurrentBlockColor`):**
  - Immediate read on live `sink` tip: `Block [id] doesn't have any merger block.`
  - Read on the **exact same hash** `3 s` later (`8–18` virtual-chain blocks merged on top): **`blue: true`**.
  - Read on first added virtual-chain ancestor: **`blue: true`**.
  - **Conclusion:** Unread color on the working branch was a runner tooling bug (querying the unmerged tip), not a red block or consensus fault.
- **Closed-lock CLTV (`lockDelta = 100`, `95` DAA blocks remaining at fund):**
  - Early spend A (`tx.lockTime = 0`, before lock): **rejected** (`Unsatisfied lock time: locktime requirement not satisfied -- locktime is greater than the transaction locktime: 1626664 > 0`).
  - Early spend B (`tx.lockTime = lockAt`, `95` DAA before lock): **rejected** (`transaction input #0 is not finalized`).
  - Exact boundary test (`now === lockAt`): **rejected** (`transaction input #0 is not finalized`), confirming strict `tx.lockTime < virtualDaaScore` finality.
  - After-lock spend (`now = 1,626,667 > lockAt = 1,626,664`, `waitedMs = 21,972 ms`): **accepted and mined** in `getVirtualChainFromBlock` (`confirmMs = 22,279 ms`), **exact mass `1,675`, exact fee `167,500` sompi (`0.00167500 tKAS`) at `100` sompi/gram**.

## 3. Three-host verification and triple-node Evidence A

A synchronized wave ran across all three dedicated test hosts — **Linux host**, **desktop gaming PC**, and **Mini PC** — each connected to its own synced `2.3.0-tn14.1` `kaspad` node, with strictly isolated worker addresses (`115` per host = `345` unique addresses, **`0` overlap**, Rule 22) and pre-funded mature UTXOs (Rule 19). All three hosts kept disk free space well above the 15 GB floor (Rule 13).

Evidence A was computed independently on **all three synced nodes** via `getVirtualChainFromBlock` (`includeAcceptedTransactionIds: true`) and classified transaction-by-transaction via `getTransactionsByAcceptingBlock` (`987/987` accepted transactions fetched with `0` errors). **All three nodes returned bit-for-bit identical counts.**

### Triple-node Evidence A reconciliation

| Metric | Linux node | Desktop gaming PC node | Mini PC node |
| --- | --- | --- | --- |
| Server version / synced | `2.3.0-tn14.1` / `true` | `2.3.0-tn14.1` / `true` | `2.3.0-tn14.1` / `true` |
| Mempool after wave | `0` | `0` | `0` |
| Pre-wave anchor block color (`getCurrentBlockColor`) | `blue: true` | `blue: true` | `blue: true` |
| Active accepting blocks | `49` | `49` | `49` |
| Coinbase-marker failures (`coinbase != 1` per block) | `0` | `0` | `0` |
| Removed chain blocks (live-tip GHOSTDAG shift) | `3` | `3` | `3` |
| Total accepted txids in window | `987` | `987` | `987` |
| Coinbase txs excluded | `49` | `49` | `49` |
| Total non-coinbase accepted txs | `938` | `938` | `938` |
| **Own-fleet workload txs mined (Linux / Desk / Mini)** | **`876` (`292 / 292 / 292`)** | **`876` (`292 / 292 / 292`)** | **`876` (`292 / 292 / 292`)** |
| Own-fleet funding splits mined | `3` (`1` per host) | `3` (`1` per host) | `3` (`1` per host) |
| **Own-fleet total non-coinbase mined** | **`879`** | **`879`** | **`879`** |
| **External ambient non-coinbase txs (excluded)** | **`59`** | **`59`** | **`59`** |
| Crashes | `0` | `0` | `0` |

### Per-class latency, DAA delta, and fee calibration (three-host combined, `n = 876`)

Latencies are measured from per-tx submit timestamp to accepting-block header timestamp; DAA deltas are measured from per-tx submit DAA score to accepting-block DAA score (removing the wave-start DAA bias noted on the single-node log).

| Workload class | Mined | Mass | Rate (sompi/g) | Fee (sompi) | Fee (tKAS) | Latency p50 / p90 / p95 / p99 / max (ms) | DAA delta p50 / p90 / p95 / p99 / max |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 81-byte `pow-rail/seal` (18 branch rows) | `657 / 657` | `1,705` | `100` | `170,500` | `0.00170500` | `2,391 / 3,664 / 3,707 / 3,810 / 4,909` | `15 / 30 / 31 / 31 / 32` |
| Native tKAS payment (2 outputs, 6 tKAS -> 2 + change) | `51 / 51` | `5,837` | `100` | `583,700` | `0.00583700` | `923 / 1,058 / 1,102 / 1,102 / 1,102` | `8 / 11 / 11 / 11 / 11` |
| Draft-labeled payment (`unit: native-tKAS`, `minted: false`) | `51 / 51` | `5,837` | `100` | `583,700` | `0.00583700` | `918 / 1,058 / 1,058 / 1,058 / 1,058` | `8 / 11 / 11 / 11 / 11` |
| Zero-sig P2SH (`OP_DATA_2 <id> OP_DROP OP_TRUE`) | `72 / 72` | `575` | `100` | `57,500` | `0.00057500` | `916 / 1,057 / 1,057 / 1,058 / 1,058` | `8 / 11 / 11 / 11 / 11` |
| Priority canary — `100` sompi/g | `15 / 15` | `1,624` | `100` | `162,400` | `0.00162400` | `914 / 1,057 / 1,057 / 1,057 / 1,057` | `8 / 11 / 11 / 11 / 11` |
| Priority canary — `500` sompi/g | `15 / 15` | `1,624` | `500` | `812,000` | `0.00812000` | `913 / 1,057 / 1,057 / 1,057 / 1,057` | `8 / 11 / 11 / 11 / 11` |
| Priority canary — `2,500` sompi/g | `15 / 15` | `1,624` | `2,500` | `4,060,000` | `0.04060000` | `912 / 1,057 / 1,057 / 1,057 / 1,057` | `8 / 11 / 11 / 11 / 11` |

**Fee & storage-mass note:** In the single-node runner (`10 tKAS` split -> `4 tKAS` payee + `6 tKAS` change), native payment mass was `3,169` (`316,900` sompi). In the three-host wave (`6 tKAS` split -> `2 tKAS` payee + `~4 tKAS` change), KIP-9 storage mass (`C/out1 + C/out2 - C/in`) dominates and raises mass to `5,837` (`583,700` sompi) for both plain and 81-byte-payload two-output payments. All three canary tiers confirmed in identical latency bands (`p50 912–914 ms`, `max 1,057 ms`) because the mempool was quiet (`0` before and after) — this is a quiet-mempool sample, not a congestion or priority-separation result.

## 4. Rule 21 stability check

- Unread block color: **resolved** as a tooling bug (`blue: true` once merged).
- Coinbase marker: **clean** (`0` failures across all `49` blocks; `1` coinbase per block).
- Early CLTV spend: **strictly rejected** on both `lockTime = 0` and `lockTime = lockAt` before `now > lockAt`.
- Node crashes / desync: **none** (`0` crashes across all 3 hosts; all nodes synced before and after).
- Removed chain blocks: `3` on the live-tip `getVirtualChainFromBlock` window (normal minor 10-BPS GHOSTDAG tip shift; `0` own-fleet transactions dropped, `879/879` confirmed identically on all 3 nodes). **No Rule 21 critical anomaly triggered.**

## 5. Architectural boundary (local vs L1, draft KSD, and vProgs)

- **Stays local:** ERP databases (Odoo), sensor images and point clouds (Keyence), vehicle traces, telemetry files, prompts, model weights, medical recordings, and private business records never belong on L1.
- **Sequenced on L1:** 81-byte `pow-rail/seal` commitments (or batch roots), covenant state transitions (including CLTV timeout vaults), native settlement payments, and witnesses fetched while the accepting block remains inside the pruning window.
- **Draft Kaspa Dollar (`KSD`):** Not live in `v2.3.0`, not minted here, and every draft-labeled transaction in this run moved native `tKAS` with `minted: false`. Even once a decentralized stable unit exists, fiat on/off-ramp conversion costs still dwarf L1 mass fees.
- **vProgs:** Separate unreleased concept. Local off-chain execution paired with an 81-byte L1 seal is **not** a vProg.
- **Escrow timeout gap:** `seal_escrow.sil` and `seal_escrow_hardened.sil` still lack an on-chain timeout path; the verified raw CLTV vault (`code/covenant/timeout-vault.md`) proves the primitive on TN14 but is not yet integrated into those two SilverScript files.
