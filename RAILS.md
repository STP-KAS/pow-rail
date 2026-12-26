# The rails

Proof of work. No office. The network name is in the table because the table cites files. The property under test is the missing office.

Three properties matter more than any feature list.

**Permissionless.** Anyone who pays the fee can broadcast a valid transaction. No account approves it or closes it.

**No issuer.** KAS was fair-launched in November 2021. No company mints it, freezes it, or redeems it. A covenant can lock KAS under script rules. Miners enforce the script. A covenant with no refund path can leave the coins that entered it locked, under the key the script requires. That key is not an issuer of KAS. It cannot mint the coin, and it cannot freeze coins that never entered the script.

**One off switch.** The chain runs while miners mine. Stopping it means a majority of the hashrate stopping, or the paths to those miners failing. Subpoenaing a foundation does not halt the blocks. A pool can leave a transaction out of the blocks that pool builds. Another miner can still include it. That delay is not the chain stopping. The companies themselves can still be compelled, even while the chain continues.

Checked 26 December 2026 against the pin board [STP-KAS/kaspa-master-file](https://github.com/STP-KAS/kaspa-master-file), the releases named below, and the logs in [STP-KAS/tn-master](https://github.com/STP-KAS/tn-master). This page is not that board. Where this page and the board's Now section disagree, Now wins.

## What is live

| Piece | Live fact |
| --- | --- |
| Consensus | GHOSTDAG, about 10 blocks a second since Crescendo. [KIP-2](https://github.com/kaspanet/kips/blob/master/kip-0002.md) (DAGKnight) is **Proposed**. |
| Node | [rusty-kaspa v2.3.0](https://github.com/kaspanet/rusty-kaspa/releases/tag/v2.3.0), 16 December 2026, tag `2607c462`. The November pages in this repository say v2.1.0 because that was the release they were checked against. The execution logs of 20 December say which binary each run used. |
| Order | [KIP-21](https://github.com/kaspanet/kips/blob/master/kip-0021.md) is **Active**. One header commitment over application lanes, plus miner payloads. A prover for one lane follows that lane's activity. This study does not name a prover. |
| Covenants | Toccata, from DAA score 474165565. Scripts can lock KAS and check state on their own continuation. [KIP-17](https://github.com/kaspanet/kips/blob/master/kip-0017.md) and [KIP-20](https://github.com/kaspanet/kips/blob/master/kip-0020.md) are **Active**. |
| Proof check | [KIP-16](https://github.com/kaspanet/kips/blob/master/kip-0016.md) is **Active**. In v2.3.0, `OpZkPrecompile` is deprecated for new scripts and the ZK SDK is removed. A new SpaceX or Tesla proof does not start there. |
| Compiler | [SilverScript v1.0.3](https://github.com/kaspanet/silverscript/releases/tag/v1.0.3), 19 December 2026. The notes say ZK support was removed. The tag this repository compiled against is [v1.0.0](https://github.com/kaspanet/silverscript/releases/tag/v1.0.0). Master moves. The tag on the artifact is the pin for that artifact. |
| Token layout | [KCC-1](https://github.com/kaspanet/kccs/blob/main/kcc-0001.md), [KCC-2](https://github.com/kaspanet/kccs/blob/main/kcc-0002.md), and [KCC-20](https://github.com/kaspanet/kccs/blob/main/kcc-0020.md) say **Final**. A Final convention is a shared layout. It is not a dollar. Michael Sutton has said a properly written KCC-20 covenant gets base-layer enforcement of those rules, and that one buggy instance is not a verdict on the engine. |
| Money on the rail | **KAS.** It moves. It is not a peg. |

Anyone can run a node from [kaspanet/rusty-kaspa](https://github.com/kaspanet/rusty-kaspa). Anyone can read a header. Anyone can broadcast. SpaceX, Tesla, Odoo, and Keyence do not have to run infrastructure for someone else to seal a hash of a public document.

## What a builder can do today

**Seal a hash.** Put a digest in a transaction or a miner payload. A default node can show that transaction while the block is still at or after its pruning point. After that, a kept copy or a node that kept history. The file is not in the 81 bytes. The 20 December public-node probe measured a pruning window of about 37.55 hours on those two v2.1.0 nodes, above the 108,000-second floor, and header-only bodies on the parent of the pruning point. That is one observation. It is not a promise that every node keeps the same window.

**Lock KAS.** A covenant holds coins until the script's own condition is met. [`seal_escrow.sil`](code/covenant/seal_escrow.sil) requires an arbiter signature and a document hash. It does not require a timeout. On 20 December the unhardened script allowed two inputs to be satisfied by one output. [`seal_escrow_hardened.sil`](code/covenant/seal_escrow_hardened.sil) binds input `i` to output `i`. On a local v2.3.0 Testnet-10 node the cross-input drain was rejected and an honest batch confirmed. Use the hardened file if the example is the starting point. The amount has to be required in the script. The compiler does not lock the amount by itself. The hardcoded 1,000 sompi fee was below the mass rate and the node rejected it.

**Pay KAS.** Two parties who both want KAS can settle without an acquirer. Fees are KAS too. The relay rule is a mass rate, 100 sompi per gram on the larger of compute mass and normalized transient mass, not a percentage of the amount. Read the fee estimate from more than one node. Cap it. If a node restarts, its mempool is gone and the transaction has to be sent again. If the node is dead, stop. A failed submit is a reject.

**Batch a covenant.** v2.3.0 can list outputs by covenant id when the node is started with the covenant index. That is a query. It is not an indexer, and it is not a dollar. kascov is a separate covenant indexer. A normal node does not serve that index by default.

## Rails people are building

These are public artifacts. A repository is not an activation. An open pull is not a merged KIP.

| Rail | What it is | State on 26 December 2026 |
| --- | --- | --- |
| SilverScript | The covenant compiler. | v1.0.3 is the newest tag. This repository's escrow bytes were compiled with v1.0.0. |
| KCC-20 and the Final KCCs | A shared token layout on covenants. | Headers say Final. Final is a convention, not a product audit. |
| Argent | Actor language that lowers to SilverScript. [argent-lang/argent](https://github.com/argent-lang/argent). | Pushed 23 December 2026. No tag. The repository's own standard is that it is not release-ready. |
| Sutton DEX | [`dex.ag`](https://github.com/argent-lang/argent-playground/blob/master/ag/dex/dex.ag) and `dex_registry.ag` in the Argent playground. Sutton's public note: a pair binds a whitelisted asset by template hash and covenant id. | Example code. Not a tagged exchange. A separate testnet venue, DagDex, was described on 26 December by KasStacker as Argent pools on Testnet 10, source not public, site gated until a planned 1 January 2027 opening. That description is theirs. This desk did not open the site. |
| Inter-covenant calls | Sutton's November 2026 question: one covenant asks another for a value, such as a swap fee, inside one transaction. | A design discussion. Not a KIP. Not merged into the node. |
| Governance-shaped covenants | [kccs pull 29](https://github.com/kaspanet/kccs/pull/29) proposes KCC-3, KCC-4, and KCC-5: a reputation deed, a slashable bond, an identity registry. | Not on main. Numbers in an open pull are a request. |
| Shorless | [shorless.com](https://shorless.com). Alexander Säfström, 7 December 2026: a mobile wallet with hash-based one-time signatures, signing design from Sutton's [kaspa-ots-chain](https://github.com/michaelsutton/kaspa-ots-chain). One deposit address, a covenant vault, a fresh key each spend. | Announced. Not an elliptic-curve import. Not this repository. A seed stays off every page here. |
| PQAI | Hash-based signatures beside Schnorr and ECDSA, and QuHash in place of MuHash. SPHINCS+, WOTS+C, and field opcodes for later STARK checks are on the `pq` branch. | Proposed. Ori Newman's 13 December roadmap aims at the end of January 2027, subject to adoption. Testnet 14 is the public rehearsal. Mainnet `pq` activation was still unset on the pin board. A hardened escrow was run there on 26 December. The inputs were still Schnorr. The log is [the Testnet 14 note](docs/tn14-hardened-escrow-2026-12-26.md). |
| Kaspa Dollar | A vault of KAS, a miner-median price, a unit that aims at one dollar, no issuer freeze key. | Draft. Fundraiser reported funded by the people who joined it. Not in v2.3.0. See [DOLLAR.md](DOLLAR.md). |
| Stable portfolio | More than one such unit, still with no freeze key. | This desk's question. [PORTFOLIO.md](PORTFOLIO.md). Not built. |
| DAGKnight | Ordering by measured delay instead of a fixed parameter. | KIP-2 Proposed. Not in v2.3.0. |
| vProgs | A lane for a proved program. | No release. A tic-tac-toe covenant is not a vProg. |
| Name overlays | Community name work this desk has read beside the pin board. | Not a consensus rule. Not a payment. |

## What this desk has already run

Testnet-10 only. tKAS has no value. The counter is our own node unless the log says Kaspa Pulse. The 21 December v2.3.0 mixed runs drove six workloads at once: a 32 KB payload, an Argent ticket, a pool swap, tic-tac-toe, a vault mint, and an escrow lane. The sequencing study records compact transactions confirming, stateful multi-step lanes being more fragile than a single swap, storage mass dominating small outputs, and the unhardened escrow drain that the hardened script then refused. Those pages use the word this study has retired for an unproven limit. Read the rates as the highest observed under that setup, on that day, with that tooling. They are not mainnet, and they are not a dollar.

The classroom on [sixpack.wtf](https://sixpack.wtf) invoices a testnet label against locked testnet KAS. It says so. It is not Kaspa Dollar and not this portfolio.

Testnet 14, 26 December, is a separate log. One hardened escrow, three shapes: a sponsored release confirmed, a drain shape rejected after the script ran, an honest batch confirmed. The node reported `2.3.0-tn14.1`. The compiler was the v1.0.0 pin. The encoder tests, 17 passed and 0 failed, check the 81-byte layout and do not broadcast. That log is not the six workloads, not a load test, and not a post-quantum signature.

## What is not live

| Name | State on this date |
| --- | --- |
| DAGKnight | KIP-2 Proposed. Not in v2.3.0. |
| vProgs | No release. |
| Kaspa Dollar | A published design and a reported-complete fundraiser. Not a coin in the node. |
| The portfolio | A question in this repository. No script. |
| 100 blocks a second | Not an activation. |
| `OpZkPrecompile` for new work | Deprecated in v2.3.0. Removed from SilverScript v1.0.3. |
| PQAI on mainnet | Proposed. Testnet 14 is the rehearsal. |

If DAGKnight lands, clients can accept a seal on a measured delay. If vProgs lands, a lane can anchor a proved state machine, not only a hash. If a dollar with no issuer ever lands, a covenant can aim at one dollar. If a portfolio is ever specified, it is still a covenant and a price source, not an office. None of that changes the off switch. The off switch remains the miners. None of that flies a rocket, energizes a coil, closes a relay, or accepts a lot.

## What the rail will not do

- It will not keep a launch license, a spectrum grant, a factory permit, or a calibration certificate's legal force. It can carry the hash. The document stays where the verifier already looks.
- It will not override an order served on SpaceX, Tesla, Odoo SA, a partner, or Keyence. The company can still be forced to stop a service it operates.
- It will not hide data. A public chain is a poor place for export-controlled designs, customer prompts, neural recordings, inspection images, and vehicle traces.
- It will not clear a power market, route Starlink, or authenticate a command a car or a safety PLC must execute in milliseconds. Those systems already have a faster, private mechanism. See [teslamotors/vehicle-command](https://github.com/teslamotors/vehicle-command) and [teslamotors/ttpoe](https://github.com/teslamotors/ttpoe).
- It will not make a one to two percent bank conversion cheap. The chain fee is the mass rate. The bank door is the larger number. The cheap transaction stops there.

The encoder, the vector tests, and the covenant are in [the code notes](code/BYTES.md).
