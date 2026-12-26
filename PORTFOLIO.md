# A decentralized stable portfolio

Experimental. A question. Not a coin, not a fund, and not Kaspa Dollar's product.

The dollar page asks whether one unit can aim at one dollar with KAS locked in a covenant and a price from miner votes, and with no company key that can freeze the unit after it moves. This page asks the next question. A portfolio is more than one such unit, held so that a shock in one collateral does not have to be the whole position, and still with no freeze key.

This repository does not build it. This pass did not test it on Testnet 14 or anywhere else.

## What it is

A set of covenant positions whose scripts, not an issuer, decide how value moves. Each position publishes its collateral, its rule, and its price source. A holder can move from one position to another by a transaction both sides already understand. Nothing in the set adds `addBlackList` to native KAS. Nothing in the set gives one company a key that reaches units which never entered its script.

Kaspa Dollar, if it ever matches its own page, would be one position in that set: KAS collateral, a miner-median price, redemption that returns KAS, a shortfall that stays on the vault that suffered it. The published design is one unit, not a basket. Putting words on this page does not add a basket to their site.

The classroom invoice on sixpack.wtf is a testnet label on testnet KAS the address already held. A later quote does not reprice the lock. That is a teaching book. It is not a portfolio, and it is not a dollar.

USDT and USDC are issuer IOUs. A freeze key at the issuer freezes the token wherever it sits. Bridging one of them onto a Kaspa covenant does not remove that key. They are not positions in this portfolio. They are not the fee.

## Why it is interesting

One vault has one collateral price. The dollar page already says a deep fall can leave part of a unit unbacked, and that the protocol does not mint a new asset to spread the hole. A portfolio is the attempt to let a holder hold more than one rule without appointing a treasurer who can freeze the lot.

The companies in the branch pages buy in dollars, euros, and yen. Part 1 of the study can pay them only in KAS. Part 2 can pay them in the draft unit only after that unit exists, and only between people who already hold it. A portfolio would be the same sentence with more than one unit. It still would not pay a supplier who wants a bank deposit. Redeeming returns collateral on the rail. Selling that collateral for bank money is the fiat door. A one to two percent door is larger than the chain fee. The cheap transaction stops at the bank. This desk has not built the pool. A testnet book is not that pool.

## How it would have to be built

Not like this repository's escrow. [`seal_escrow.sil`](code/covenant/seal_escrow.sil) locks KAS until an arbiter signs against a document hash. The hardened file stops one output from satisfying two inputs. Neither file mints a unit, prices a basket, or redeems a dollar.

A portfolio that deserved the name would need, in public, before anyone called it live:

1. A script per position, compiled from a named compiler tag, with the launch preimage a verifier can read. Sutton's public standard for a deployed covenant is that launch proof. This page does not supply one.
2. A price source that is not a company signature. The dollar page uses a median of miner coinbase votes and a proof against the KIP-21 commitment. v2.3.0 deprecates `OpZkPrecompile` for new scripts. A new proof does not copy the November tags. If no valid price is posted, the dollar page stops the actions that need a price. A portfolio inherits that problem once per position.
3. A rule for the hole. The dollar page refuses to socialize a shortfall onto other vaults. A portfolio that quietly refilled one unit from another would be a treasurer. This reading refuses that.
4. An exit that is honest about the bank. Keypad in euros, dollars, or yen. Settlement on the rail in the unit or in KAS. The conversion sits outside the covenant.
5. A test on a testnet, counted on a node, with the misses kept. Testnet coins have no value. This pass did not start that test.

Argent's playground DEX is a swap of covenant assets, not a stable portfolio. A pool price is a reserve ratio. It is not a median of miner votes, and it is not a promise of one dollar. DagDex, as described by others on 26 December, is a testnet venue. This desk did not review its scripts. Shorless moves KAS under hash-based keys. It does not mint a basket.

## No freeze

The phrase is a property, not a slogan.

- Native KAS: no issuer, so no issuer freeze. Miner fees still apply. A pool can delay a transaction. Another miner can include it.
- A covenant: can lock the coins that entered it, for as long as the script says, including forever if the script has no refund. That is the script. It is not a blacklist of the coin.
- An issuer stablecoin: can freeze or destroy the token after it has moved. That fails the test this study is running.
- The portfolio, if it is ever built to this page: each position may lock what entered it. No position receives a key over the others, and no company receives a key over KAS that stayed outside.

The unhardened escrow showed the other failure. A script that checks only `outputs[0]` can let a second input drain to a third party. "No freeze" does not mean "no bug." The hardened script is the repair this repository actually ran. It is still an arbiter escrow, not a portfolio.

## What it does not become

It does not keep a license, a beam, a contactor, a sensor, or a vehicle command. It does not clear a sanction. It does not make the fiat door free. It does not exist because the dollar fundraiser was reported full. A funded draft is still a draft until the script, the proof, and the activation are public and the node you run accepts them.

Label on this page: **C**. A guess about what would be worth specifying. Not a measurement.
