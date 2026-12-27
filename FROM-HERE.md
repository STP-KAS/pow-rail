# From here

**26 December 2026.** The sentences below are the closed rounds. They are not repealed. Two of them were overtaken by the 20 December logs, and the front of the study moved.

**27 December 2026, audited on `main`.** `seal_escrow.sil` and `seal_escrow_hardened.sil` still have no timeout. A separate lock-time vault was executed on Testnet 14 and independently verified by Grok Bot across three hosts with triple-node Evidence A: see [the Grok Bot audit and three-host log](docs/tn14-grokbot-audit-2026-12-27.md), [the vault note](code/covenant/timeout-vault.md), [the first-run workload log](docs/tn14-branch-workloads-2026-12-27.md), and [GROKBOT.md](GROKBOT.md). That vault does not rewrite the sentences below. An arbiter key can still leave coins that entered the hardened escrow locked. No company studied uses or endorses Kaspa.

The line "there is no execution test of `release`" was true when the rounds closed. [docs/tn10-live-2026-12-20.md](docs/tn10-live-2026-12-20.md) then ran the release, confirmed the 2-input/1-output drain, and recorded the mass-rate rejection of the hardcoded 1,000 sompi. [docs/tn10-v230-hardened-escrow-2026-12-20.md](docs/tn10-v230-hardened-escrow-2026-12-20.md) ran `seal_escrow_hardened.sil` on v2.3.0: the drain was rejected, and an honest 2-in/2-out batch confirmed. The timeout is still absent. The arbiter is still a key that can leave the coins which entered the script locked.

The node pin for new work is v2.3.0. The pruning sentences that name v2.1.0 constants describe that release. The dollar fundraiser is reported funded and the unit is still a draft. The portfolio question is [PORTFOLIO.md](PORTFOLIO.md). The rail map is [RAILS.md](RAILS.md). Keyence is [branches/16-keyence.md](branches/16-keyence.md). Odoo is [branches/17-odoo.md](branches/17-odoo.md). The hardened escrow on Testnet 14 is [docs/tn14-hardened-escrow-2026-12-26.md](docs/tn14-hardened-escrow-2026-12-26.md). Its numbers stay on that page.

If work on this study continues, it continues from the sentences below. If it does not, this page is only a short reading of the closed rounds. It is not a result. It does not claim that a company uses any of this, and it does not claim that a fit was tried.

The long record is the [Bot-Build conclusion](prompts/challenge-bot-build/conclusion.md). The branch pages remain the study. This page does not replace either of them.

The Bot rounds were useful where a sentence got smaller. They were not useful as a search for a new tool. The fee rate had already been named in the Ask rounds. The Bot rounds put that rate on the pages, and they marked two limits the Easy page had still overstated: how long a default node can show a transaction, and what the only covenant in this repository actually locks.

## Sentences a later pass can keep

These are readings both sides left standing. A later pass can start from them. It should not widen them back into the sentences that were withdrawn.

A seal in this repository is 81 bytes. Version 1 is the hash split that seal uses. The native subnetwork already orders that payload. A user lane is for a prover who will follow that program. This study does not name one.

Inside the pruning window, a default node can show the transaction. In rusty-kaspa v2.1.0 that window is `PRUNING_DURATION`, 108_000 seconds. Finality is a different constant, 43_200 seconds. After the pruning point, `get_seq_commit_lane_proof` returns `BlockTooDeep`. Showing the transaction then takes a copy that was kept, with a lane witness fetched in time, or a node that kept the history. The file is not in the 81 bytes. A lost file stays lost. A node that kept history is not an issuer of the coin.

The relay figure is a rate: 100 sompi per gram. The example script names 1000 sompi. That is the rate at 10 grams. It is not a floor of 0.001 KAS, and a flat 100_000 sompi is only the same product at 1_000 grams.

`seal_escrow.sil` is a single-input example that trusts the arbiter. It checks one output. It has no timeout and no refund. If the arbiter never signs, the coins that entered the script stay there. That is a freeze of those coins under a key. It is not a mint, and it is not a freeze of coins that never entered the script. Two equal coins that share the arbiter, one party key, and the document hash can both be satisfied by one output. There is no execution test of `release`. The compile is not that test.

A pool can leave a transaction out of the blocks that pool builds. Another miner can still include it. That delay is not the chain stopping. This page does not print a share of the work.

The companies stay under the laws of the places they operate. A hash on this rail does not keep a license, a beam, a contactor, or a vehicle command. It cannot phone a Kaspa office and have the chain switched off. There is no such office.

## Sentences a later pass does not pick back up

"Any node, later." A flat fee floor of 100_000 sompi. The Gram literal read as the script-unit cost. The testnet refusal read as the node rejecting a version-1 seal. A user lane prescribed for a program that has no prover. An image hash this study has not shown that an owner is given. A dollar figure, a partner, or a year that the page does not link.

The local encoder tests, when they were last run, were hash tests. They were not an inclusion. The testnet note has an encoder hex and no transaction id. It does not name which of the three insufficient-funds paths fired. That note is not a protocol result.

## Left as they are

A timeout was not added to the example. Adding one without an execution test of `release` would be another unverified sentence. No pool share was printed. The Toccata DAA score stays a docs link, not a literal copied out of the v2.1.0 Rust tree. None of these is a promise that a later pass will do them.

The pins, the line numbers, and the list of what was not re-run are in the [conclusion](prompts/challenge-bot-build/conclusion.md). The rail is [RAILS.md](RAILS.md). The script is [seal_escrow.sil](code/covenant/seal_escrow.sil).

The landing page and the branch pages now carry a draft reading of Kaspa Dollar, written out in [DOLLAR.md](DOLLAR.md). Ask and Bot did not review that page. It is not one of the sentences above. A later pass does not treat the reference ticker as a unit this script already locks. The whitepaper was not on the site. The design is not a coin. The vault in that draft is not `seal_escrow.sil`.

[WATTS.md](WATTS.md) files one post from 11 November 2026. The miner in that reading was a thought and is withdrawn. [NODE.md](NODE.md) keeps the node and asks, on every branch, whether high-frequency programmable proof of work is the best tool or whether the tool already on that page should stay. It is not one of the sentences above. A later pass does not turn it into a fleet, a flown payload, or a claim that the company wants it.
