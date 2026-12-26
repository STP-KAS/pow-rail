# Testnet 14: `seal_escrow_hardened.sil` (2026-12-26)

- **Evidence level:** A for the three script results below. A synced Testnet 14 node, UTXO index on, reported `serverVersion` `2.3.0-tn14.1`. This pass did not rebuild the node. The stock release is [rusty-kaspa v2.3.0](https://github.com/kaspanet/rusty-kaspa/releases/tag/v2.3.0), tag `2607c462`, 16 December 2026. The binary string and the release tag are different facts.
- **Compiler:** `silverc` from SilverScript tag `v1.0.0`, commit `3ed9733`. The artifact field `compiler_version` is `0.1.0`, which is the string that tag compares. Redeem script 264 bytes. Release dispatch tag `fd3b77fc`. This run was not recompiled with v1.0.3.
- **Contract:** [`code/covenant/seal_escrow_hardened.sil`](../code/covenant/seal_escrow_hardened.sil). `seal_escrow.sil` was left as it was.
- **Network:** Testnet 14. tKAS. These figures do not move to Testnet 10 and do not move to mainnet. The signatures were Schnorr. Testnet 14 is the PQAI rehearsal. This spend did not use a hash-based signature.

No transaction id, address, host, or key is on this page.

## What was simulated before the broadcast

`kaspa-seal` was tested offline the same day: 17 passed, 0 failed. `layout_the_covenant_checks` locks the 81-byte layout the script reads: magic `pow-rail/seal`, version byte `0x01`, and the 32-byte document hash at payload bytes 17 through 49. Branch and kind are encoded. The script does not compare them.

The hashed file was the sentence "Odoo journal line beside a Keyence calibration hash. Study pass 26 December 2026. The file stays off the chain." The encoder used branch Supply and kind Inspection. The file was not broadcast.

The SilverScript `cli-debugger` in that v1.0.0 checkout builds its sample transaction with an empty payload. It cannot host this 81-byte seal, so it was not used as the execution. The script engine that ran the bytecode is the node.

## What the node enforced before the covenant rule

Version 1 commits a compute budget per input. The free allowance is 9,999 script units. One Schnorr check is about 100,000 units, so a budget of 0 dies before the output rule.

Two earlier submits of this same contract, with the budget not on the wire, were rejected for that reason and are not covenant verdicts:

| Reported use | Limit | What it means |
| --- | ---: | --- |
| 100000 | 9999 | The signature check alone was over the free allowance. |
| 100891 | 9999 | The same class, on a later attempt, still over the free allowance. Sponsored release, drain shape, and honest batch all died there. |

The submits in the table below used version 1 and compute budget 20 on every input (`sigOpCount` 0 beside it). Budget 20 allows 209,999 script units. The mass column is `calculateTransactionMass` in the SDK on the transaction that was submitted. The node did not return a separate mass field.

Each escrow output that the script accepts is the input amount minus 1,000 sompi. There was no change output. The sponsor input was the fee.

## Results

| Case | Shape | SDK mass | Node | When |
| --- | --- | ---: | --- | --- |
| Sponsored release | 1 escrow + 1 sponsor. One buyer output of 999,999,000 sompi. | 5,132 | **Accepted** in 6 ms. That buyer output was visible in the UTXO index in 620 ms. | `virtualDaaScore` 1,260,385 at the start of the attempt. |
| Drain shape | 2 escrows + 1 sponsor. Buyer output 999,999,000 sompi, and a second output of 1,000,000,000 sompi locked to the sponsor. The second output is not reduced by 1,000 sompi and is not a buyer or seller lock. | 7,969 | **Rejected** in 4 ms. The node said the script ran and verification failed. The five escrow coins and the sponsor coin were still unspent afterward. | `virtualDaaScore` 1,265,943 at the start of the attempt. |
| Honest batch | The same two escrow coins + the sponsor. Buyer output 999,999,000 sompi and seller output 999,999,000 sompi. | 7,969 | **Accepted** in 1 ms. The seller output was visible in the UTXO index in 306 ms. | `virtualDaaScore` 1,265,947 after that confirmation. |

A submit of the drain shape earlier the same day was rejected because an output was already spent by a transaction in the mempool. That reject did not run the script. It is not a row in the table. After it cleared, the node held five escrow coins of 10 tKAS and one sponsor coin. The drain and the honest batch used two of those escrow coins. A later read, `virtualDaaScore` 1,267,232, showed three escrow coins of 10 tKAS still locked, two buyer outputs, one seller output, and no sponsor coin. Those three coins were not swept.

## What this is not

The 20 December Testnet 10 log stays on Testnet 10. Its masses were 3,753 and 9,476, and its confirmations were 764 ms and 656 ms, with a change output this pass did not build. Do not paste those numbers onto this table.

This was not an Odoo database, not a Keyence file, not Kaspa Dollar, and not the portfolio. The portfolio was not run.
