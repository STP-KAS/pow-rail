# Lock-time vault, 27 December 2026

**Experimental. Not advice. Not a company deployment.** The banner is [the disclaimer](../../DISCLAIMER.md).

This note is on working branch `study/tn14-branch-sims-2026-12-27`. It does not replace [From here](../../FROM-HERE.md).

`seal_escrow.sil` and `seal_escrow_hardened.sil` were not edited and were not re-run. Both still have no timeout. An arbiter key can still leave coins that entered the hardened escrow locked. The 26 December execution of that escrow stays on [its own page](../../docs/tn14-hardened-escrow-2026-12-26.md).

The vault below is a separate pay-to-script-hash output. It was executed on Testnet 14, node version `2.3.0-tn14.1`, by Grok Build on one Windows desktop node. The count is single-node. It is not a dual-node check.

## Script

The redeem script is four operations:

1. Push the lock, a DAA score.
2. `OP_CHECKLOCKTIMEVERIFY` (opcode 176). It pops that score.
3. Push the owner's x-only public key.
4. `OP_CHECKSIG`.

The signature script is two pushes and nothing else. The first push is the 65-byte Schnorr signature (sighash type All, with the trailing zero byte). The second push is the redeem script. `payToScriptHashSignatureScript` was tried on the first execution and produced a signature script the node rejected as not push-only. That reject happened before the lock rule. It is an encoding result.

The spending transaction sets `lockTime` to the value under test, sets the input sequence to 0, sets `sigOpCount` to 1, and commits the version-1 signature hash with `ComputeCommit.fromSigOpCount(1)`. The fee is mass times 100 sompi per gram. The mass loop prices a dummy push of 65 bytes plus the real redeem bytes, then signs.

The follow-up chose the lock as the virtual DAA score just after funding, plus 250. The early spend used lock time 0. The later spend used lock time equal to the lock.

## What ran

Two executions. The signing keys were kept in process memory and were not written down.

| Execution | Early spend | After the lock | Witness of seals |
| --- | --- | --- | --- |
| First, inside `code/sim/tn14-workloads.mjs`, lock set 120 DAA above the score at the start of the run | Rejected. `signature script is not push only`. By this point the lock was already open (`waitedMs` 0, `reachedLock` true), so the early spend could not have shown a closed lock even if the script had run. | Rejected with the same push-only message. Recorded mass 1,674, fee 167,500 sompi. | 0 of 5. `getBlock` on the accepting block returns that block's body, which did not hold the accepted seal. |
| Follow-up, same two-push shape, lock set 250 DAA above the score after funding | Rejected. `Unsatisfied lock time: locktime requirement not satisfied -- locktime is greater than the transaction locktime: 1577015 > 0`. | Accepted, then seen in `getVirtualChainFromBlock`. `reached` true. `waitedMs` 13,369. | 5 of 5. `getTransactionsByAcceptingBlock` by accepting DAA score, scanned from 1,574,200 through 1,574,700. Each payload was 81 bytes and began with `pow-rail/seal`. Misses: 0. Pruned: false. |

The follow-up fee was not tabulated. No fee is stated for that spend.

The first-run vault output was not spent. Its key was not stored. Leave it. The follow-up output was spent by the accepted transaction above.

`getCurrentBlockColor` on the virtual parent returned `Block [id] doesn't have any merger block.` The parent color stayed unread. That is not a red-block record and not a crash. The same unread color is in the workload log.

The committed runner now builds the two-push signature script in `lockTx`, and it fetches a seal with `getTransactionsByAcceptingBlock` by accepting-block hash. The successful spend and the 5-of-5 witness were the follow-up, not a second full run of the runner. The hash form of the witness call was not re-executed after that edit. An audit re-runs both.
