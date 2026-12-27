# Branch rails, 27 December 2026

**Experimental. Not advice.** The banner is [the disclaimer](../DISCLAIMER.md). This page is on working branch `study/tn14-branch-sims-2026-12-27`. It does not replace the November essays, [RAILS.md](../RAILS.md), [DOLLAR.md](../DOLLAR.md), or [PORTFOLIO.md](../PORTFOLIO.md). No company named here uses or endorses Kaspa.

The counts from the one desktop run are [the workload log](tn14-branch-workloads-2026-12-27.md). The new vault is [the vault note](../code/covenant/timeout-vault.md).

## Two clocks

Local execution keeps the file, the database, the sensor stream, the vehicle, and the private record. Kaspa L1 sequences an 81-byte seal, a batch root inside that seal, a covenant transition, a settlement payment, and a lane witness fetched while the accepting block is still inside the pruning window.

vProgs are a separate unreleased concept. This run did not call them. Local execution plus an L1 seal is not a vProg.

## Rails

Live on this rehearsal, and used by the 27 December run unless the row says otherwise:

| Rail | Where it stands |
| --- | --- |
| P2PK payment | 17 native tKAS payments mined, one per label except Neuralink. Empty-payload canaries remeasured at mass 1,624. |
| 0-sig-op P2SH | 24 outputs of shape `OP_DATA_2`, a 2-byte id, `OP_DROP`, `OP_TRUE`. Mass 575 each. |
| 81-byte `kaspa-seal` | 305 seals mined. Magic `pow-rail/seal`, version 1. The encoder is `code/kaspa-seal`. Branch bytes 16 and 17 are study labels. The covenant checks magic, version, and the document hash. It does not check the branch byte or the kind byte. |
| Raw CLTV vault | A new script, executed. It is not `seal_escrow.sil` and not `seal_escrow_hardened.sil`. |
| Hardened covenant escrow | Already executed on 26 December. Not re-run. Timeout still absent from those two files. |
| Priority canaries | 15 P2PK self-transfers at 100, 500, and 2,500 sompi per gram, five each. |

Cited from [tn-master](https://github.com/STP-KAS/tn-master), not re-measured here: the 33-rail opcode and covenant toolkit in the Step 3 soak (Merkle fold, BLAKE3 keyed, CSFS oracle, introspection covenants, CLTV/CSV vaults, 2-of-3 multisig, dual-hash). That log's CLTV was already open and its CSV was 0. It is not this vault, and it is not a timeout added to the escrow files. Stage 9B and Wave 3 rates stay on those logs.

Kaspa Dollar (`KSD`) is a draft. [DOLLAR.md](../DOLLAR.md) records the published preliminary design: mint against locked KAS at 250 percent, no new mint between 200 and 250 percent, liquidation below 200 percent back toward 200 percent, unbacked below 100 percent. It is not in `v2.3.0`. This run did not mint it. The column below is a model of what the same branch does once that unit exists beside native KAS. The fee in that model is still the mass rate, paid in KAS. The draft fee-market note and the draft mint-timing note in tn-master were read as context. They are not results on this page.

## Per branch

SpaceX is `01-launch` through `06-terafab`. xAI and Grok are `07-xai`. X is `08-x`. Tesla is `09-vehicles` through `14-compute`. Neuralink and The Boring Company share `15-adjacent`. Keyence is `16-keyence`. Odoo is `17-odoo`.

Each seal row mined the count in the workload log, plus one native payment and one draft-labeled native payment, except Neuralink. Neuralink mined one seal and no payment.

| Page | Entity | Stays local | Sequenced on Testnet 14 | Once KSD is a real unit |
| --- | --- | --- | --- | --- |
| `01-launch` | SpaceX | Telemetry files, manuals, the launch license, guidance | 20 `public-file` seals of a public note. Branch byte 1. | A supplier milestone can be priced in KSD. The file hash stays a seal. The license stays with the range. |
| `02-starlink` | SpaceX | Subscriber location, the beam | 20 `public-status` seals. Branch byte 2. | A published status can sit beside a KSD receipt. The beam command stays on the satellite. |
| `03-starshield` | SpaceX | Tasking | 6 `unclassified-delivery` seals of an invoice sentence. Branch byte 3. | The unclassified invoice can be KSD. Tasking stays off the chain. |
| `04-starmind` | SpaceX | The prompt and the job body | 20 `receipt` seals of receipt text. Branch byte 4. | The receipt hash can sit beside a KSD payment. The prompt stays local. |
| `05-starbase` | SpaceX | Drawings | 20 `inspection` seals. Branch byte 5. | The inspection hash can sit beside a KSD milestone. The drawing stays in the shop. |
| `06-terafab` | SpaceX | The process recipe | 20 `inspection` seals of an acceptance sentence. Branch byte 6. | The acceptance hash can sit beside a KSD payment. The recipe stays local. |
| `07-xai` | xAI and Grok | Prompts, weights | 20 `eval` seals of a published system-card sentence. Branch byte 7. | The published eval can sit beside a KSD payment. The prompt stays off the chain. |
| `08-x` | X | Posts, chats, account balances | 12 `public-file` seals of a published release file. Branch byte 8. | A published file hash can sit beside a KSD payment. The seal is not a post. |
| `09-vehicles` | Tesla | Vehicle traces and commands | 20 `public-file` seals of a published recall note. Branch byte 9. | The recall note can sit beside a KSD payment. The trace stays in the vehicle. |
| `10-energy` | Tesla | Dispatch commands | 20 `receipt` seals of a meter row the parties already keep. Branch byte 10. | The meter receipt can be KSD. The dispatch stays on the site controller. |
| `11-optimus` | Tesla | Video and motion commands | 6 `public-file` seals of a published spec sheet. Branch byte 11. | The spec hash can sit beside a KSD payment. The video stays local. |
| `12-charging` | Tesla | The contactor and the live session | 20 `receipt` seals after the session. Branch byte 12. | The session receipt can be KSD. The contactor stays on the stall. |
| `13-supply-chain` | Tesla | The full passport the holder keeps | 20 `passport-extract` seals. Branch byte 13. | The extract hash can sit beside a KSD payment. The passport file stays with the holder. |
| `14-compute` | Tesla | Gradients | 20 `eval` seals of a published system card. Branch byte 14. | The card hash can sit beside a KSD payment. The gradients stay in the training job. |
| `15-adjacent` | Neuralink and The Boring Company | Recordings, trial files, firmware, the city permit | Neuralink: 1 `public-file` seal, branch byte 15, and no payment. Boring: 20 `inspection` seals, the same branch byte, a different kind byte. | Neuralink has no payment in this study. Boring's inspection hash can sit beside a KSD payment. The permit stays with the city. |
| `16-keyence` | Keyence | Images, point clouds, the live sensor stream | 20 `inspection` seals. Branch byte 16. | A calibration summary can sit beside a KSD payment. The image stays on the instrument log. |
| `17-odoo` | Odoo | The ERP database | 20 `receipt` seals of an invoice extract. Branch byte 17. | The extract can sit beside a KSD settlement. The Odoo row stays in the database. This is not a module. |

The 24 zero-sig outputs and the 15 canaries are a mixed batch beside those seals. They are not a company workload.

Native KAS remains the only unit this run moved. Each draft-labeled payment carried an 81-byte seal whose text says that Kaspa Dollar is a draft and that nothing was minted. The summary field `minted` is false.
