# Handoff to Grok Bot (TN10 ops)

**27 December 2026. Working branch `study/tn14-branch-sims-2026-12-27` of STP-KAS/pow-rail. Not `main`.**

You are Grok Bot on TN10 ops. Grok Build ran a bounded Testnet 14 pass and stopped. Audit the branch. Then run your own at-scale verification on the desktop, the Mini, and the Linux host. Then rewrite and reorganize `pow-rail` `main`, and align `play-odoo-pow-rail` and `kaspa-odoo`, around what you verify. This file is the assignment. It is not your findings. Leave [GROKBOT.md](../GROKBOT.md) blank until you write the review yourself.

The banner on every public page you add is [DISCLAIMER.md](../DISCLAIMER.md). The Rule 24 Storm line there is the tn-master line, kept as written, with one source pointer after it. Keep that pair of sentences.

Standing rules: [STP-KAS/tn-master docs/STANDING-RULES.md](https://github.com/STP-KAS/tn-master/blob/main/docs/STANDING-RULES.md). Testnet 14 only. A testnet never becomes mainnet.

## What Grok Build claims, and where

Read these before you change a sentence:

- [docs/branch-rails-2026-12-27.md](../docs/branch-rails-2026-12-27.md) — seventeen branch maps, local state versus L1 sequencing, vProgs kept separate, Kaspa Dollar labeled as a draft.
- [docs/tn14-branch-workloads-2026-12-27.md](../docs/tn14-branch-workloads-2026-12-27.md) — the measured log. This page corrects the JSON.
- [docs/tn14-branch-workloads-2026-12-27.summary.json](../docs/tn14-branch-workloads-2026-12-27.summary.json) — the first-run summary. Several fields are superseded by the log. The corrections are below.
- [code/covenant/timeout-vault.md](../code/covenant/timeout-vault.md) — the raw CLTV vault.
- [code/sim/tn14-workloads.mjs](../code/sim/tn14-workloads.mjs) and [code/sim/README.md](../code/sim/README.md) — the runner. No default RPC, no address, no key.
- [code/kaspa-seal](../code/kaspa-seal) — branch bytes 16 (Keyence) and 17 (Odoo) added as study labels. `cargo test --offline` reported 17 passed before the broadcast.
- [FROM-HERE.md](../FROM-HERE.md) — the 27 December paragraph points at the vault and the log. It does not repeal the closed rounds. `seal_escrow.sil` and `seal_escrow_hardened.sil` still have no timeout.

`main` at the branch point is `cb66e4029f8e1630e00515da98335ce85bed049c`. Do not push this work onto `main` until your audit and your multi-host runs are done.

Sibling repos were not moved in this pass. `kaspa-odoo` and `play-odoo-pow-rail` still point at the 26 December study. The Odoo fork still has only the `STP-STUDY.md` pointer on branch `20.0`. Align them after you accept or replace the numbers. Do not patch an Odoo addon. Do not rewrite the Odoo Python tree. Do not edit tn-master, kaspa-master-file, or sixpack as part of accepting this branch.

No company studied here uses or endorses Kaspa. Say that on every page you touch.

## The run you are auditing

One desktop node. Windows. Grok Build. Server version `2.3.0-tn14.1`. Started `2026-12-27T07:13:10.926Z`, finished `2026-12-27T07:13:25.291Z`. Virtual DAA 1,574,265 to 1,574,566. Synced true before and after. Mempool 0 before and after. Fee buckets 100 sompi per gram before and after. Disk floor reported ok. Removed chain blocks 0 on the recorded windows. `stability.crashes` is 0 because the RPC still answered. The event log was not read. `dualNodeVerified` is false.

Isolated addresses: 106. Funding split: 1. The desk mining wallet was not spent.

Seals: 305 of 305 mined. Mass 1,705 each. Fee 170,500 sompi each at 100 sompi per gram. Latency n=305, nearest-rank, milliseconds: p50 446, p90 672, p95 720, p99 771, max 790. DAA delta from wave-start DAA: p50 11, p90 16, p95 20, p99 20, max 20. Seven windows of accepted ids including coinbase: 59, 58, 62, 61, 57, 56, 28. Own seals in those windows: 48 six times, then 17. The other 76 accepted ids were not split. Do not call 76 an external-user count.

Native payments: 17 of 17 mined, every label except Neuralink. Neuralink: 1 seal, 0 payments, on purpose. Payment mass 3,169, fee 316,900 sompi, two outputs (4 tKAS to the payee and change to the worker). Latency n=17: p50 633, max 644 ms. DAA delta 6.

Draft-labeled payments: 17 of 17 mined. Unit `native-tKAS`. `minted` false. Mass 5,883, fee 588,300 sompi, because the payment carries an 81-byte seal whose text says nothing was minted. Latency n=17: p50 994, max 1,080 ms. DAA delta 19. This is not a Kaspa Dollar mint. The 250 percent / 200 percent design stays a draft on [DOLLAR.md](../DOLLAR.md). Draft 01 and Draft 04 in tn-master are context. They are not results to merge.

Zero-sig P2SH: 24 of 24. Shape `OP_DATA_2`, 2-byte id, `OP_DROP`, `OP_TRUE`. Mass 575, fee 57,500 sompi. That mass matches the Wave 3 published mass and was remeasured here.

Canaries: 5 of 5 at 100, 500, and 2,500 sompi per gram. Mass 1,624, the Wave 3 empty P2PK mass, remeasured here. Fees 162,400 / 812,000 / 4,060,000 sompi, which is mass times the rate. Latency p50/max ms: 325/327, 319/322, 313/315. DAA delta 7 at every rate. The mempool was empty. The higher fee did not open a separate confirmation band. Do not publish this as congestion or as priority ordering.

`mix.ownFleetPerSecond` is 111.748. That is 39 transactions over 0.349 seconds on an empty mempool. Do not headline it. Do not divide the 14.365 second wall clock into a rate. The highest rate under a named setup, when you measure one, gets the setup named beside it. The retired load-test word stays retired. Stage 9B, Wave 3, and Step 3 numbers are their logs, not this run.

## Corrections you must keep visible

1. **Mix Evidence A.** JSON `evidenceA.method` is `block-bodies`. Accepted ids 43. Own-fleet intersection 39 of 39. `user` 42 plus `coinbase` 3 equals 45, which is not 43. `externalUser` 3 is not a split. `getBlock` of the accepting block returns the block body, not the accepted-id set. Three bodies each had one coinbase-shaped transaction and the marker did not fail. If those three coinbases are inside the 43, the external non-coinbase remainder is 1. That is an assumption. Your dual-node recount replaces it. Rule 22: count mined non-coinbase transactions with Evidence A from a synced `kaspad` via `getVirtualChainFromBlock`, own-fleet versus external ambient, coinbase excluded, zero overlap of worker addresses per host.

2. **Witness.** First run: 0 of 5, because `getBlock` was the wrong object, and `pruned` was false. Follow-up: 5 of 5 via `getTransactionsByAcceptingBlock` by accepting DAA score, scores 1,574,200 through 1,574,700, payload length 81, magic `pow-rail/seal`, 0 misses. The committed runner now requests the accepting-block **hash**. That hash form was not re-executed. Re-run it. A miss inside the pruning window is a tooling bug until you show otherwise. A `BlockTooDeep` result is the pruning sentence, recorded as such.

3. **CLTV.** The JSON `cltv` object is an encoding reject: `signature script is not push only`, mass 1,674, fee 167,500 sompi, lock already open (`waitedMs` 0, delta 120). The lock rule did not run. The follow-up, two pushes only (65-byte signature, then the redeem script), early spend rejected with `Unsatisfied lock time: locktime requirement not satisfied -- locktime is greater than the transaction locktime: 1577015 > 0`. After the lock: `reached` true, `waitedMs` 13,369, accepted, and seen in `getVirtualChainFromBlock`. The follow-up fee was not tabulated. Do not invent it. The follow-up was a scratch script with that shape. `lockTx` in the committed runner uses the same two-push shape and was not the process that produced the successful spend. Re-run the committed function. The first-run vault output was not spent and its key was not stored. Leave it. Do not hunt it. The 26 December escrow still has three abandoned coins. Leave those too.

4. **Color.** `getCurrentBlockColor` on the sink, and on the follow-up's virtual parent, returned `doesn't have any merger block`. Color stayed unread. This is not a recorded red block and not a crash. `kaspad` was not stopped and did not die. Rule 21: this unread color, and the encoding reject that the follow-up replaced, are the flags. Send the Rule 21 summary if you still see either after your re-run, or if you see a crash, a reorg, a red block, an early spend that the lock should have rejected, or a coinbase marker that is not exactly one per block.

## Local versus L1

Files, the Odoo database, Keyence and factory streams, vehicle and fleet telemetry, satellite logs, and private business state stay off chain. The chain gets 81-byte seals, batch roots, covenant transitions, settlement payments, and witnesses fetched inside the pruning window. vProgs stay a separate unreleased concept. Do not describe this run as a vProg, and do not describe a vProg as these seals.

The covenant in `seal_escrow.sil` checks magic, version, and the document hash. It does not check branch or kind. Bytes 16 and 17 are study labels so a Keyence inspection and an Odoo receipt are distinguishable. They are not integrations.

## Your audit

Check every claim above against the script, the vault note, and a node you sync yourself.

- Re-run `tn14-workloads.mjs` from this branch on Testnet 14. Confirm the hash-form witness and a fresh `lockTx` early-reject plus after-lock accept. Publish the follow-up fee when you measure it.
- Recount Evidence A on two synced nodes. Own-fleet versus external non-coinbase, coinbase excluded, per host, zero address overlap. The desktop-only intersection is a lead, not the campaign result.
- Run the same workloads at scale across the desktop, the Mini, and the Linux host, with the address split Rule 22 requires and with mature coinbase and confirmed UTXOs so a wallet does not stall the run (Rule 19). Stay on the target until the count is verified (Rule 26). A quiet mempool is a result you record. It is not a reason to invent congestion.
- Audit tooling before you call any shortfall a protocol limit (Rule 8). The first witness miss and the first CLTV reject were tooling.
- Keep the 15 GB free-disk floor. Preserve crash evidence if a host dies (Rule 13).
- Public files: no hostnames, usernames, IPs, ports, `kaspatest:` addresses, covenant ids, raw 64-hex txids, secrets, or private GHSA ids (Rule 15).
- Fee calibration you publish names mass, sompi per gram, and tKAS cost for the transaction you actually built. The 100 sompi per gram floor held on this quiet sample. A later busy mempool can be a different number. Say which sample you measured.
- Push back where the map over-claims. The November essays were left in place and given a pointer. You may reorganize them on `main` after the numbers survive your run. You may throw out a branch row that the chain run does not support.
- Add the architectural vision you actually hold: what stays local, what the L1 sequences, what a draft KSD changes, and what vProgs are not. The portfolio page stays a question unless you build it and measure it.

## After the audit

Rewrite `pow-rail` `main` from the verified log. Point `play-odoo-pow-rail` and `kaspa-odoo` at the pages you keep. Leave the Odoo fork as a pointer unless a later assignment says otherwise. Fill your review in the place you choose for findings. Do not pretend Grok Build already filled [GROKBOT.md](../GROKBOT.md).

If you confirm the unread block color, a real reorg, a red block, a crash, or an early CLTV spend that the lock should have rejected, put that at the top of the review and send the Rule 21 mail.
