# TN10 `v2.3.0` Live Batch Scaling (`N = 5..255`) & `KOC2` Payload Composability Report (2026-12-20)

- **Evidence:** A (live execution on synced local Kaspa Testnet-10 `kaspad v2.3.0`, `vDAA ~654,242,600`)
- **Counter:** Local TN10 `v2.3.0` node. Not Pulse's count.
- **Setup:** Local synced Windows 11 Pro `kaspad v2.3.0` TN10 node (`C:\Users\Fermi\...`) with UTXO index; contracts compiled on Linux box with SilverScript `silverc` (`v0.1.0`). TN10 only; tKAS has no value.

## 1. `seal_escrow_hardened.sil` (`264 B`) Batch Scaling to Exact `N_max`

Using `code/covenant/seal_escrow_hardened.sil` untouched (per-input binding to `tx.outputs[this.activeInputIndex]`, `1.0 tKAS` per escrow, `1,000`-sompi escrow fee deduct, 81-byte `pow-rail/seal` v1 payload), we settled batches of `N` escrows in a single sponsored `tx.version = 1` transaction (`N` escrow inputs at `0..N-1` with `sigOpCount = 0`, `computeBudget = 11` + 1 P2PK sponsor input at index `N` with `sigOpCount = 0`, `computeBudget = 10` -> `N` alternating buyer/seller payouts at `0..N-1` + 1 sponsor change at `N`):

| `N` escrows | Status | `escrowBudget` | `wasmMass` | `v2.3.0 nodeMass` | Fee paid (sompi) | Confirm (ms) |
| ---: | --- | ---: | ---: | ---: | ---: | ---: |
| `5` | CONFIRMED | `11` | `48,787` | `11,392` | `1,159,200` | `165` |
| `10` | CONFIRMED | `11` | `95,757` | `21,077` | `2,127,700` | `320` |
| `20` | CONFIRMED | `11` | `183,869` | `40,447` | `4,064,700` | `785` |
| `40` | CONFIRMED | `11` | `333,463` | `79,187` | `7,938,700` | `642` |
| `255` (`N_max`) | **CONFIRMED** | `11` | `230,607` | `495,642` | `49,584,200` | `329` |
| `256` (`N_max + 1`) | **REJECTED** | `11` | `231,508` | `497,579` (fit) | — | `false stack entry at end of script execution` |
| `262` (mass cliff) | **REJECTED** | `11` | — | `509,201` | — | `transaction compute mass of 509201 is larger than max allowed size of 500000` |

### What we observed
- **Exact linear mass formula:** `nodeMass(N) = 1,707 + 1,937 * N` at minimal `computeBudget = 11` per escrow input (verified across `N = 5, 10, 20, 40, 148, 202, 229, 243, 250, 253, 255`).
- **Exact live ceiling `N_max = 255`:** `255` escrows settled atomically in a single transaction (`256` inputs / `256` outputs, `nodeMass = 495,642`, confirmed in `329 ms`). At `N = 256` (`257` inputs / `257` outputs, projected `nodeMass = 497,579 < 500,000`), the transaction passed the `500,000` compute-mass check and was rejected during script verification (`failed to verify the signature script: false stack entry at end of script execution`), two escrows below the `500,000` compute-mass ceiling (`N = 257` fits mass, `N = 258+` / `N = 262` hits `compute mass > 500000`).
- **Funding-side KIP-9 storage mass note:** Splitting 1 large input into `100 x 1.0 tKAS` escrow outputs in one funding tx was rejected by KIP-9 (`storage mass of 1000019 is larger than max allowed size of 500000`), whereas chunking funding into `40 x 1.0 tKAS` outputs per tx confirmed cleanly.
- All `7` leftover escrows from the `262`-escrow test pool were cleanly settled (`484 ms`), leaving `0` escrow UTXOs behind.

## 2. `KOC2` Large-Payload Composability & `tx.version` Consensus Check

1. **Strict 81-byte guard on `seal_escrow_hardened.sil` (`264 B`):** Attempting to settle `seal_escrow_hardened.sil` with a `65,536 B` signed `KOC2` payload was **REJECTED** on-chain (`failed to verify the signature script: script ran, but verification failed`), confirming `require(OpTxPayloadLen() == 81)` enforces exact payload length.
2. **Composable `seal_escrow_koc2.sil` (`256 B`, new companion contract):** Keeping `seal_escrow_hardened.sil` untouched, we added `code/covenant/seal_escrow_koc2.sil` which binds each escrow input to `tx.outputs[this.activeInputIndex]` while inspecting a `KOC2` v1 header (`OpTxPayloadLen() >= 146`, `"KOC2"` magic, version `0x01`, `bodySha256` at bytes `18..50`).
   - **`65,536 B` signed `KOC2` receipt:** **CONFIRMED** (`tx.version = 1`, `escrowBudget = 11`, `nodeMass = 132,542`, `fee = 13,274,200` sompi, `323 ms`). Fetched back via `getBlocks` and verified **byte-for-byte**, **SHA-256 digest**, and **Schnorr signature** (`PASS`).
   - **`200,000 B` signed `KOC2` receipt:** **CONFIRMED** (`tx.version = 1`, `escrowBudget = 11`, `nodeMass = 401,470`, `fee = 40,167,000` sompi, `1,102 ms`). Fetched back via `getBlocks` and verified **byte-for-byte**, **SHA-256 digest**, and **Schnorr signature** (`PASS`).
3. **Stateless P2SH introspection under `tx.version = 0`:** Spending a valid `seal_escrow_hardened.sil` UTXO (no `covenantId`) with `tx.version = 0` (`sigOpCount = 1`, 81-byte `pow-rail/seal` payload) **CONFIRMED** (`nodeMass = 3,540`, `fee = 374,000` sompi, `842 ms`). By contrast, spending an active `covenantId` UTXO with `tx.version = 0` was rejected on-chain (see `tn-master` Finding 235).

## 3. Sweep & Caveats

- All ephemeral keys and all contract addresses ended at `0` UTXOs / `0.0000 tKAS`.
- Caveats: `N = 256` script-verification rejection was observed live on `v2.3.0` without tracing whether the boundary lives inside the VM's `OpTxInput*`/`OpTxOutput*` index encoding or SilverScript's compiled bytecode for index `255`/`256`; `seal_escrow_koc2.sil` is a TN10 test companion and has not been audited for mainnet.
