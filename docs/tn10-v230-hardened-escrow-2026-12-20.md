# TN10 `v2.3.0` Live Verification: `seal_escrow_hardened.sil` (2026-12-20)

- **Evidence level:** A (live on-chain Testnet-10 `kaspad v2.3.0` execution, local synced Windows 11 Pro node with UTXO index)
- **Compiler:** SilverScript `v1.0.0` (`silverc`), compiled bytecode `264 B`
- **Contract:** [`code/covenant/seal_escrow_hardened.sil`](../code/covenant/seal_escrow_hardened.sil) (original `seal_escrow.sil` left untouched for reproducibility)
- **Counter:** Not Pulse's count

## What we changed

In `seal_escrow.sil`, every escrow input checked `tx.outputs[0]` for its payout value and buyer/seller `ScriptPubKeyP2PK`. As we observed on both `v2.1.0` and `v2.3.0`, two escrow inputs in one transaction could both be satisfied by a single payout at `tx.outputs[0]`, allowing the second escrow's funds to be drained to an arbitrary `tx.outputs[1]`.

In `seal_escrow_hardened.sil`, we bind each escrow input strictly to its own output slot:

```sil
int idx = this.activeInputIndex;
int minerFee = 1000;
require(tx.inputs[idx].value > minerFee);
int amount = tx.inputs[idx].value - minerFee;
require(tx.outputs[idx].value == amount);
...
bool sendsToBuyer = tx.outputs[idx].scriptPubKey == byte[](buyerLock);
bool sendsToSeller = tx.outputs[idx].scriptPubKey == byte[](sellerLock);
require(sendsToBuyer || sendsToSeller);
```

This keeps both single sponsored release and honest `N`-in/`N`-out batch release working, while making 2-in/1-out cross-input satisfaction impossible because input 1 enforces its own payout value and buyer/seller lockscript on `tx.outputs[1]`.

## Live `v2.3.0` results (2026-12-20, Brussels time ~09:49)

| Test case | Shape | WASM mass | Outcome on `v2.3.0` | Confirmation |
| --- | --- | ---: | --- | ---: |
| 1a. Normal sponsored release | 1 escrow (in 0) + 1 fee sponsor (in 1) -> buyer payout (out 0) + sponsor change (out 1), 81-byte `pow-rail/seal` v1 payload | `3,753` | **CONFIRMED** | `764 ms` |
| 1b. 2-in/1-out satisfaction exploit | 2 hardened escrows (in 0, in 1) + 1 sponsor (in 2) -> 1 buyer payout (out 0) + thief drain (out 1) + change (out 2) | `9,476` | **REJECTED ON-CHAIN** (`failed to verify the signature script: script ran, but verification failed`) | — |
| 1c. Honest 2-in/2-out batch release | Same 2 live hardened escrows (in 0, in 1) + 1 sponsor (in 2) -> buyer payout (out 0) + seller payout (out 1) + change (out 2) | `9,476` | **CONFIRMED** | `656 ms` |

## Clean sweep

All test escrow payouts (buyer, seller, sponsor change) were swept back cleanly after the run, with `0.0000 tKAS` remaining across all ephemeral keys.
