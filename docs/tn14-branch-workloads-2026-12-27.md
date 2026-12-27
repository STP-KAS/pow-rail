# Testnet 14 branch workloads, 27 December 2026

**Experimental. Not advice. Not a company deployment.** The banner is [the disclaimer](../DISCLAIMER.md).

Working branch: `study/tn14-branch-sims-2026-12-27`. Runner: Grok Build. OS: Windows. Network: Testnet 14. Reported server version: `2.3.0-tn14.1`, the same at the start and at the end. Evidence: one desktop node. `dualNodeVerified` is false. This page is not the Stage 9B, Wave 3, or Step 3 campaign in [tn-master](https://github.com/STP-KAS/tn-master). Those rates stay on their logs.

The script is [code/sim/tn14-workloads.mjs](../code/sim/tn14-workloads.mjs). The first-run JSON, with the fields this page corrects, is [tn14-branch-workloads-2026-12-27.summary.json](tn14-branch-workloads-2026-12-27.summary.json). The rail map is [branch-rails-2026-12-27.md](branch-rails-2026-12-27.md). The vault is [the vault note](../code/covenant/timeout-vault.md).

No company named in the study uses or endorses Kaspa. Kaspa Dollar was not minted. vProgs were not called. Neuralink recordings, vehicle traces, inspection images, and prompts were not broadcast.

## Window

| Field | Value |
| --- | --- |
| Started | `2026-12-27T07:13:10.926Z` |
| Finished | `2026-12-27T07:13:25.291Z` |
| Wall clock | 14.365 seconds |
| Virtual DAA | 1,574,265 to 1,574,566 |
| Blue score at the end | 1,572,587 |
| Synced before and after | true |
| Mempool size before and after | 0 |
| Fee estimate before and after | priority, normal, and low buckets all 100 sompi per gram |
| Disk floor | free space above 15 GB (`diskFloorOk` true) |
| Removed chain blocks on the seal windows and on the mix window | 0 |
| Crashes | 0, meaning the RPC still answered when the run finished. The Windows event log was not read. |
| Isolated addresses | 106. One funding address, 48 seal workers, 17 payees, 15 canary addresses, 24 zero-sig addresses, and one vault address. The runner aborts if that set is smaller. |
| Funding split | 1 transaction |

An ambient probe in the 3 seconds before the run saw 28 accepted ids, 9.33 ids per second, and 0 removed chain blocks. Those ids are not this fleet.

The 14.365 seconds include sequential waves and confirmation polls. Dividing the mined count by that clock is not a throughput result. The figure `ownFleetPerSecond` 111.748 in the JSON is 39 transactions over 0.349 seconds from submit until the first poll that already saw the whole mix, on an empty mempool. It is a sample of that poll. It is not a sustained rate and not a property of the network.

## How a confirmation was counted

A transaction is mined here when its id appears in `getVirtualChainFromBlock` from the sink captured for that wave, with accepted transaction ids included. Latency is wall-clock milliseconds from the moment `submit` resolves to that sighting. Percentiles are nearest-rank.

The DAA delta is the accepting block's DAA score minus the virtual DAA read at the **start of the wave**, not at each submit. Later submits in the same wave read high. That bias is in `sealDaaDelta` and in every other DAA column on this page.

Own-fleet is the intersection of those accepted ids with the ids this process recorded. Coinbase was not split out of the seal windows. The method label on the mix block in the JSON is `block-bodies`. A block body is not the accepted-id set. The correction is under the mix section.

Mass and fee below were summed from the private id log after the run. Each class divides evenly, and each fee is mass times the sompi-per-gram rate. 1 tKAS is 100,000,000 sompi. The tKAS column is that division of the measured sompi.

## Seals

305 submitted, 305 accepted, 305 mined, 0 rejected. Each seal is an 81-byte payload from `seal-file`. Mass 1,705 per seal, which is the empty P2PK mass 1,624 plus 81 payload bytes. Fee 170,500 sompi per seal at 100 sompi per gram, 0.001705 tKAS. Class mass 520,025. Class fee 52,002,500 sompi.

`cargo test --offline` in `code/kaspa-seal` reported 17 passed before the broadcast. The library tests cover branch bytes 16 and 17. The `seal-file` binary has no tests of its own. It was the encoder the runner built and called.

| Label | Entity | Kind | Mined |
| --- | --- | --- | --- |
| launch, starlink, starmind, starbase, terafab | SpaceX | public-file, public-status, receipt, inspection, inspection | 20 each |
| starshield | SpaceX | unclassified-delivery | 6 |
| xai | xAI and Grok | eval | 20 |
| x | X | public-file | 12 |
| vehicles, energy, charging, supply, compute | Tesla | public-file, receipt, receipt, passport-extract, eval | 20 each |
| optimus | Tesla | public-file | 6 |
| neuralink | Neuralink | public-file, branch byte 15 (Adjacent) | 1 |
| boring | The Boring Company | inspection, branch byte 15 (Adjacent) | 20 |
| keyence | Keyence | inspection, branch byte 16 | 20 |
| odoo | Odoo | receipt, branch byte 17 | 20 |

Seal latency, n=305, milliseconds: p50 446, p90 672, p95 720, p99 771, max 790.

Seal DAA delta from wave start, n=305: p50 11, p90 16, p95 20, p99 20, max 20.

Seven acceptance windows, accepted ids including coinbase, then own seals seen, missing 0, removed chain blocks 0:

| Accepted ids | Own seals |
| --- | --- |
| 59 | 48 |
| 58 | 48 |
| 62 | 48 |
| 61 | 48 |
| 57 | 48 |
| 56 | 48 |
| 28 | 17 |

Sum of accepted ids: 381. Own seals: 305. The other 76 ids were not split into coinbase and external users. They are not an external-user count.

## Payments

17 of 17 native payments mined. Neuralink submitted 0. The recorded reason is `no medical or neural payment was built`.

Each payment is one input and two outputs: 4 tKAS to the payee, change back to the worker. Mass 3,169. Fee 316,900 sompi at 100 sompi per gram, 0.003169 tKAS. Class mass 53,873. Class fee 5,387,300 sompi.

Latency, n=17, milliseconds: p50 633, p90 643, p95 644, p99 644, max 644. DAA delta from wave start: 6 on every row.

## Draft-labeled payments

17 of 17 mined. Unit string in the summary: `native-tKAS`. `minted`: false. Neuralink submitted 0. The recorded reason is `no draft-unit payment was built for that branch`.

Each one is the same two-output payment plus an 81-byte seal. The sealed text says Kaspa Dollar is a draft, the output is native tKAS, and nothing was minted. The branch byte is the label's own byte. Mass 5,883. Fee 588,300 sompi at 100 sompi per gram, 0.005883 tKAS. Class mass 100,011. Class fee 10,001,100 sompi.

Latency, n=17, milliseconds: p50 994, p90 1,070, p95 1,080, p99 1,080, max 1,080. DAA delta from wave start: 19 on every row.

## Zero-sig batch and canaries

24 of 24 zero-sig P2SH transfers mined. Shape: `OP_DATA_2`, a 2-byte id, `OP_DROP`, `OP_TRUE`. Mass 575 each, matching the mass published on the Wave 3 log and remeasured here. Fee 57,500 sompi each at 100 sompi per gram, 0.000575 tKAS. Class mass 13,800. Class fee 1,380,000 sompi.

15 of 15 canaries mined, five at each rate. Empty-payload P2PK mass 1,624 each, remeasured here and matching the Wave 3 published mass. Class mass at each rate: 8,120.

| Rate, sompi per gram | Fee per transaction | Fee, tKAS | Latency p50 / max, ms | DAA delta |
| --- | --- | --- | --- | --- |
| 100 | 162,400 sompi | 0.001624 | 325 / 327 | 7 |
| 500 | 812,000 sompi | 0.008120 | 319 / 322 | 7 |
| 2,500 | 4,060,000 sompi | 0.040600 | 313 / 315 | 7 |

The mempool was empty and every fee bucket was already 100 sompi per gram. The higher rate did not buy a separate confirmation band on this sample. This is not a congestion result and not a priority-ordering result.

The mix window recorded `submitToLastPollSeconds` 0.349, `minedInSet` 39, `missing` 0. Those 39 are the 24 zero-sig transfers plus the 15 canaries.

## Evidence A on the mix window

Accepted ids in the window: 43. Own-fleet intersection: 39 of 39. Removed chain blocks: 0. Three accepting blocks were read. Each block body had exactly one coinbase-shaped transaction, and the coinbase marker did not fail.

The JSON also says `user` 42, `coinbase` 3, and `externalUser` 3, from those block bodies. 42 plus 3 is 45, which is not the 43 accepted ids. The body count is not the accepted set. `externalUser` 3 is not the external split.

If the three coinbases sit inside the 43 accepted ids, the external non-coinbase remainder is 43 minus 39 minus 3, which is 1. That sentence assumes one coinbase per accepting block and assumes those coinbases are inside the accepted-id list. It is an assumption beside the intersection, not a second measurement. A dual-node recount is the check that retires the assumption.

## Witness

The first execution asked `getBlock` for the accepting block with transactions included, for 5 seals. Payload-and-magic matches: 0. `pruned`: false. The accepting block's body does not contain the accepted transaction. That 0 is a fetch of the wrong object.

The follow-up called `getTransactionsByAcceptingBlock` with the accepting DAA score, scanning scores 1,574,200 through 1,574,700, for the same 5 seals. Matches: 5. Misses: 0. Each payload was 81 bytes and began with `pow-rail/seal`. Nothing in that scan was pruned.

The committed runner now calls `getTransactionsByAcceptingBlock` with the accepting-block hash. That hash form was not re-executed after the edit.

## Lock-time vault

The first execution's `cltv` object in the JSON is an encoding reject: `signature script is not push only`, on both the early spend and the spend after the lock. Mass 1,674 and fee 167,500 sompi were recorded on the second of those rejects. The lock, 120 DAA above the score at the start, was already open (`waitedMs` 0). The lock rule did not run. The output was not spent, and the key was not stored. Leave that output.

The follow-up is the vault result. Early spend rejected with `Unsatisfied lock time: locktime requirement not satisfied -- locktime is greater than the transaction locktime: 1577015 > 0`. After the lock, `reached` true, `waitedMs` 13,369, submit accepted, and `getVirtualChainFromBlock` showed the id (`mined` true). The follow-up fee was not tabulated. Details and the script are [the vault note](../code/covenant/timeout-vault.md).

## Node color

`getCurrentBlockColor` on the sink, during the first run, returned `Block [id] doesn't have any merger block.` The follow-up got the same message on the virtual parent, and the parent color stayed null. The sink was not classified. This page does not record a red block, and it does not record a crash. `stability.crashes` is 0 because the process still answered. `sinkBlue` is null.

`rule21` in the JSON lists the first-run lock-time reject and the sink color failure. The lock-time line is the encoding reject above. The color line is the unread sink. Both stay visible so a later audit can see them. The follow-up superseded the encoding reject. It did not classify the block color.

## What this run did not measure

The hardened escrow files were not modified and not re-run. Their missing timeout is unchanged. The 33-rail toolkit, the Stage 9B rate, the Wave 3 rate, and the Step 3 rate were not re-measured. Draft 01 and Draft 04 in tn-master were not treated as results. A second host did not confirm the accepted set.
