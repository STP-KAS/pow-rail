> **Experimental only. Not a product.**
>
> Do not use wallet integrations on this GitHub. STP remains a clown. [DISCLAIMER.md](DISCLAIMER.md)

# Not for sale

**27 December 2026 verified Testnet 14 audit:** [docs/tn14-grokbot-audit-2026-12-27.md](docs/tn14-grokbot-audit-2026-12-27.md) | [docs/branch-rails-2026-12-27.md](docs/branch-rails-2026-12-27.md) | [code/covenant/timeout-vault.md](code/covenant/timeout-vault.md) | [GROKBOT.md](GROKBOT.md). No company studied uses or endorses Kaspa.

> **Standing Rules:** [STP-KAS/tn-master/docs/STANDING-RULES.md](https://github.com/STP-KAS/tn-master/blob/main/docs/STANDING-RULES.md)

The working branch `study/tn14-branch-sims-2026-12-27` holds the 27 December Testnet 14 workloads. It does not replace this page. The map is [the rail map](docs/branch-rails-2026-12-27.md). The counts are [the workload log](docs/tn14-branch-workloads-2026-12-27.md). The audit prompt is [the handoff](prompts/handoff-to-grokbot-tn14-audit.md). The [disclaimer](DISCLAIMER.md) applies to those pages. No company named here uses or endorses Kaspa.

This repository is a study. It reads public proof of work next to public engineering at SpaceX, Tesla, the companies around them, and, on two later pages, Odoo and Keyence. A note on a page is not a trial and not a result. It does not claim that any of those companies uses this.

The standing rule of the study is the solution, not the coin. A solution here is a hash of a file a verifier can already see, a payment both sides already want, or a timestamp beside a book the company already keeps. Miners make the blocks. Developers maintain the software. There is no vendor and no contract. Anyone may use the infrastructure. Nothing in this repository is for sale.

It cannot phone a Kaspa office and have the chain switched off. There is no such office.

The companies stay under the laws of the places they operate. A license, a sanction, an export rule, or an order served on the company still binds them. The study looks at a hash, a covenant, and a KAS payment, and it writes down where those leave a license, a beam, a sensor, and a vehicle where they already are. The long record of the closed rounds is the [conclusion](prompts/challenge-bot-build/conclusion.md). The short list those rounds left standing is [From here](FROM-HERE.md). The 20 December logs are the execution record. The 26 December pages are this pass.

Go fuck yourself. That is for anyone who thinks this chain is a door they can shut by phone. The words are from 29 November 2023. [WIRED](https://www.wired.com/story/elon-musk-x-advertisers-interview/). [The Verge](https://www.theverge.com/2023/11/29/23981928/elon-musk-ad-boycott-go-fuck-yourself-destroy-x).

## What this pass changed

Checked 26 December 2026. The November front said rusty-kaspa v2.1.0 and a fundraiser a little over 10 percent full. Both sentences are history.

| What moved | Where it stands on this date | Label |
| --- | --- | --- |
| Node release | [rusty-kaspa v2.3.0](https://github.com/kaspanet/rusty-kaspa/releases/tag/v2.3.0), 16 December 2026, tag `2607c462`. The pin board is [kaspa-master-file](https://github.com/STP-KAS/kaspa-master-file). | The release is public. This pass did not rebuild the node. |
| Compiler | [SilverScript v1.0.3](https://github.com/kaspanet/silverscript/releases/tag/v1.0.3), 19 December 2026. The release notes name [pull 269](https://github.com/kaspanet/silverscript/pull/269), "Remove zk support". The escrow in this repository was compiled with v1.0.0. That compile stays the pin for those bytes. | Public tag. |
| Proof opcode | v2.3.0 deprecates `OpZkPrecompile` for new scripts and removes the ZK SDK. The November dollar page still talked about Groth16 and RISC Zero tags on v2.1.0. Do not design a new proof on that opcode. | Pin board, 26 December. |
| Post-quantum rehearsal | Proposed, not on master. Ori Newman, [Kaspa's Roadmap to the PQAI era](https://someone235.medium.com/kaspas-roadmap-to-the-pqai-era-f8a2560c194e), 13 December 2026: hash-based signatures and QuHash in place of MuHash, aimed at the end of January 2027, subject to adoption. The post was opened again the same day. Our own cutover log says the desk nodes joined Testnet 14 on 25 December. That log is [tn-master](https://github.com/STP-KAS/tn-master). Testnet 14 is not mainnet and not DAGKnight. | Roadmap is his post. The cutover is our log. The same day a hardened escrow was run on a node that reported `2.3.0-tn14.1`. The log is [the Testnet 14 note](docs/tn14-hardened-escrow-2026-12-26.md). Those inputs were still Schnorr. |
| Dollar draft | Still a draft. The live homepage describes "a stablecoin issued against KAS, settled on the Kaspa base layer, and funded by the people who use the network." On 25 December the project account said the community had funded it. Thread figures of about 5.0 million KAS are posts, not a balance this desk read. There is still no KSD in v2.3.0. | Homepage fetched 26 December. The balance was not counted here. |
| Portfolio | A further reading on [PORTFOLIO.md](PORTFOLIO.md). Not Kaspa Dollar's product. Not built here. No freeze key. | C. A question, not a coin. |

The closed rounds stay closed. They do not get a fourth challenge. Ask and Bot did not sign the dollar reading.

## Part 1. A clock and a KAS lock

**What.** A public clock and a KAS lock, set next to the companies. The branch pages are that reading. The matches that survived are a hash of a file already fit to publish, and a KAS payment where both sides want KAS.

**Why.** A company can be ordered. A bank, a cloud, an app store, or a direct-sales desk can cut a vendor off, because those switches have an office. KAS has no issuer who mints it or freezes coins that never entered a script. That is the property under test.

**How.** The seal is 81 bytes. Version 1 is the hash the node commits to. KIP-21, Active, commits accepted transactions by subnetwork. The native subnetwork is enough until a prover follows a lane. The example payment is [`seal_escrow.sil`](code/covenant/seal_escrow.sil). It trusts an arbiter, checks one output, and names 1000 sompi. On 20 December a live Testnet-10 node rejected that 1000 sompi release: the node asked for 200,500 sompi at compute mass 2,005. The same day a 2-input/1-output spend drained a second escrow that shared the script. [`seal_escrow_hardened.sil`](code/covenant/seal_escrow_hardened.sil) binds each input to its own output. On v2.3.0 the drain was rejected and an honest 2-in/2-out batch confirmed. Those logs are [the live note](docs/tn10-live-2026-12-20.md) and [the hardened note](docs/tn10-v230-hardened-escrow-2026-12-20.md). They are Testnet-10. On 26 December the hardened script was run again on Testnet 14. The sponsored release confirmed, the drain shape was rejected after the script ran, and an honest batch confirmed. Masses and times are in [the Testnet 14 note](docs/tn14-hardened-escrow-2026-12-26.md). They are not the Testnet 10 numbers. They are not a vehicle, a ship, a factory, or a database.

**Conclusion.** Interesting as a clock and as a KAS lock. Dull as a control system. It does not keep a launch license, a Starlink cell, a vehicle command, a contactor, a training run, a sensor reading, or a medical file.

## Part 2. A dollar design, funded, not a coin

**What.** The full reading is [DOLLAR.md](DOLLAR.md). [Kaspa Dollar](https://kaspadollar.com/how-it-works) is a published design for a token minted against KAS locked in a covenant. The homepage, read 26 December 2026, says the stablecoin is funded by the people who use the network. The project account said on 25 December that those people had funded the raise. That is a fundraiser fact. It is not an activation. The roadmap this study opened on 6 November aims at a testnet in May 2027 and a mainnet in September 2027. This pass did not re-certify the whitepaper. Code for the vault is not in this repository. This page does not ask anyone to send KAS.

**Why.** Part 1 settles in KAS. A purchase order written in dollars stays in dollars. A bank stablecoin has an issuer who can freeze the token after it moves. The published design tries to name one dollar with collateral in KAS and a price from miner votes. If that design ever matches its own page, the unit has no company freeze key. The collateral is still KAS. A large fall can leave some units unbacked. The page says the shortfall stays on those units.

**How.** As the how-it-works page stated it on 6 November, with the warning that constants may change. Minting wants locked KAS worth at least 2.5 times the units. Below 200 percent, anyone can repay part of the debt and take KAS plus a penalty. The price is the median of miner coinbase votes in a ten-minute window that counts only if at least half the blocks voted. A proof is what the page says carries that window onto the chain. v2.3.0 tells new scripts to leave `OpZkPrecompile` alone, so the proof step the November page described is not a tag a builder should copy forward. The transfer fee, when the unit exists, is the mass rate, not a percentage of the invoice.

**Conclusion.** This part is the payment sentence of part 1, rewritten as a draft dollar with no company key. The raise being reported full does not put the unit in a wallet. It would not keep a license, a beam, or a car. Redeeming returns KAS. A bank account on the far side of that KAS is a separate door. A one to two percent conversion at that door is larger than the chain fee, so the cheap transaction stops at the bank. This desk has not built that pool.

## Part 3. A portfolio, still a question

**What.** [PORTFOLIO.md](PORTFOLIO.md) asks the next question the dollar page does not answer: more than one unit, still with no freeze key, aimed at a stable purchasing power. Kaspa Dollar's published design is one vault of KAS and one unit. This desk's classroom invoice, on [sixpack.wtf](https://sixpack.wtf/rails-why.html), locks testnet KAS and writes a label. Neither is the portfolio.

**Why.** One collateral is one price. A portfolio is the attempt to keep the no-freeze property and not depend on a single vault. It is not USDT and not USDC. Those have an issuer.

**How.** Not built. The Testnet 14 log is an escrow, not this portfolio. A builder who wants the portfolio needs published scripts, a price source that is not a company key, and an exit into bank money that this repository does not provide.

**Conclusion.** The portfolio is a study question. Treating it as a product would repeat the error the closed rounds already removed.

## The rails, named

The rail page is [RAILS.md](RAILS.md). The short list a solution can actually use:

- **Live.** GHOSTDAG at about 10 blocks a second. Toccata covenants. KIP-16, 17, 20, and 21 Active. KAS. KCC-0, KCC-1, KCC-2, and KCC-20 with a Final header. SilverScript, with v1.0.0 as this repository's compile pin and v1.0.3 as the current tag.
- **Built in public, not a release.** Argent, including the DEX actors in [argent-playground](https://github.com/argent-lang/argent-playground) (`dex.ag`, `dex_registry.ag`). Michael Sutton has described a pair that binds an asset by template hash and covenant id. Argent has no tag. Shorless, announced 7 December 2026 by Alexander Säfström, a hash-based wallet whose signing design follows Sutton's one-time-signature vault. It is not an elliptic-curve import.
- **Drafts and discussions.** Kaspa Dollar. A decentralized stable portfolio. KCC pulls 3, 4, and 5 (reputation, bond, identity), not on main. Sutton's inter-covenant service call, a forum design, not a KIP. DAGKnight, KIP-2, Proposed. vProgs, no release. PQAI, proposed, rehearsed on Testnet 14, not active on mainnet.
- **Measured on Testnet 10 by this desk, and only there.** The six workloads in the 21 December v2.3.0 logs: a 32 KB payload, an Argent ticket, a pool swap, tic-tac-toe, a vault mint, and an escrow lane. Those rates are the highest observed under that setup. They are not a limit of the network, and they are not mainnet. The map is [tn-master](https://github.com/STP-KAS/tn-master). The sequencing note is [the 21 December study](https://github.com/STP-KAS/tn-master/blob/main/docs/2026-12-21-kaspa-sequencing-study.md).

## Rules this study keeps

From [tn-master standing rules](https://github.com/STP-KAS/tn-master/blob/main/docs/STANDING-RULES.md) and [the pin board](https://github.com/STP-KAS/kaspa-master-file), the lines that change a sentence here:

- Say what was measured, what probably follows from the same code, and what is a guess. The load-test word for an unproven limit stays retired.
- A number from Testnet 10 stays on Testnet 10. Testnet 14 is the post-quantum rehearsal. Mainnet is a different network.
- Pay with a QR code, a `kaspa:` URI, or a pasted txid. Never a seed.
- Native KAS is the unit a covenant can lock. A token with an issuer freeze key is not the unit and not the fee.
- The keypad can show euros or dollars. Settlement on the rail is KAS until a draft unit actually exists. The fiat door is a larger cost than the chain fee.
- Counts of other people's transactions stay in their repos. This page does not print a transaction id, a host, or an address.
- The desk operator's baseline style includes impulsive pivots and unconventional lines. That is a fixed input. It is not a reason to skip a source, and it is not a reason to bless a weak sentence.

## Branches

| Branch | Page |
| --- | --- |
| Launch: Falcon, Starship, Dragon | [branches/01-launch.md](branches/01-launch.md) |
| Starlink | [branches/02-starlink.md](branches/02-starlink.md) |
| Starshield | [branches/03-starshield.md](branches/03-starshield.md) |
| Starmind | [branches/04-starmind.md](branches/04-starmind.md) |
| Starbase and factories | [branches/05-starbase.md](branches/05-starbase.md) |
| Terafab | [branches/06-terafab.md](branches/06-terafab.md) |
| xAI and Grok | [branches/07-xai.md](branches/07-xai.md) |
| X, the platform and X Money | [branches/08-x.md](branches/08-x.md) |
| Tesla vehicles, FSD, robotaxi | [branches/09-vehicles.md](branches/09-vehicles.md) |
| Tesla energy | [branches/10-energy.md](branches/10-energy.md) |
| Optimus | [branches/11-optimus.md](branches/11-optimus.md) |
| Charging | [branches/12-charging.md](branches/12-charging.md) |
| Supply chain, service, battery records | [branches/13-supply-chain.md](branches/13-supply-chain.md) |
| Dojo, training, on-site compute | [branches/14-compute.md](branches/14-compute.md) |
| Neuralink and The Boring Company | [branches/15-adjacent.md](branches/15-adjacent.md) |
| Keyence | [branches/16-keyence.md](branches/16-keyence.md) |
| Odoo | [branches/17-odoo.md](branches/17-odoo.md) |

The fifteen November pages keep their company readings. A banner on each one points here. Keyence and Odoo are the 26 December pages, written to the same standard.

[Bytes](code/BYTES.md). [Rail](RAILS.md). [Dollar](DOLLAR.md). [Portfolio](PORTFOLIO.md). [Space watts](WATTS.md). [Node](NODE.md). [Companies](GITHUBS.md). [Map](prompts/MAP.md). [Path](LOG.md). [Grok Bot](GROKBOT.md).

**Pass dates.** 5 November 2026 for the pins and the closed rounds. 6 November 2026 for the first Kaspa Dollar reading. 11 November 2026 for the space-watts post. 20 December 2026 for the Testnet-10 execution logs. 26 December 2026 for this front, the rail page, the portfolio, Keyence, Odoo, and the Testnet 14 escrow log. All of them go stale. Check the link before repeating a status word.

[Experimental. Not advice.](DISCLAIMER.md)

---

> **Standard disclaimer.** This GitHub, not the topic above.
>
> Intentions are good; thought process is questionable. STP remains delusional. Si vis pacem, para bellum.
>
> Intern at https://sixpack.wtf/  
> X: https://x.com/StppStp · GitHub: https://github.com/STP-KAS
