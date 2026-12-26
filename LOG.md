# Log

This file is the path of the repository. The ideas are the author's. The strange framing is the author's. The files, the code, and the citations are Grok's work, done in Grok Build.

Entries are appended. A later pass does not delete an earlier idea to make the history cleaner. If the prose on another page changes, the old idea stays here.

No seeds, no keys, no private machine paths.

## 2026-12-26, the rails and the portfolio

The author asked for the study to be rewritten. Kaspa Dollar was still a draft, and the people who had found it interesting had funded the raise, so the author treated a stablecoin as coming and asked to go further: a decentralized stable portfolio, with no freeze. The rewrite had to dig through the rails, not only the companies. tn-master and kaspa-master-file were to be read, including the standing rules, and implemented in the study. The same standard was then to be applied to Keyence, the Japanese company. Each study needed a prompt for Copilot. There was no rush. The rule stayed: sell the solution, not the coin. Testnet 14 was available if a test was required.

What was checked: the pin board's Now section, tn-master standing rules and the December run index, the 20 December pow-rail logs already on this repository, SilverScript v1.0.3 and rusty-kaspa v2.3.0, the Kaspa Dollar homepage, the Keyence company pages, the Odoo about page, Shorless as announced on 7 December, Argent's playground DEX, and the unmerged KCC-3/4/5 pull. The GitHub organization counts for the Tesla and SpaceX umbrella were fetched again. They matched the November table.

What was not done: no Testnet 14 transaction. The dollar donation address was not read on a node, so the "funded" figure stays the project's statement and the posts around it. The whitepaper was not re-opened. Keyence's securities filing was not opened. tn-master and the pin board were not edited. The closed Ask and Bot rounds were not reopened.

The front, the rail page, the dollar status, the portfolio question, the Keyence branch, and the Copilot prompt are this pass. The fifteen company pages keep their November readings, with a banner pointing at the new front.

## 2026-12-26, Odoo on this rail, and a Testnet 14 escrow

The author asked to merge the Odoo reading into this repository. Keyence was already [branches/16-keyence.md](branches/16-keyence.md). Odoo is now [branches/17-odoo.md](branches/17-odoo.md). kaspa-odoo, the play pack, and `STP-STUDY.md` on the Odoo fork point here. The Python tree was not patched. tn-master and the pin board were not edited.

The same request asked for a self-audit and for the written code to be simulated and run on Testnet 14. Opened again that day: the Odoo about page, the Keyence profile, the Keyence company page, the Keyence stock information page, the rusty-kaspa v2.3.0 release, the SilverScript v1.0.3 release, and Ori Newman's PQAI post. The about-page counts held. The profile states the Prime listing and does not print code 6861. That code is on the stock page, as of 20 March 2026. The company page still states an operating margin of 51.0 percent for the year to March 2026. No revenue figure was added. The PQAI post is Ori Newman's, on `someone235.medium.com`, 13 December 2026. The OCA posts and the Kaspa Dollar homepage were not opened again in this recheck.

`kaspa-seal` was tested offline: 17 passed, 0 failed. The SilverScript debugger in the v1.0.0 checkout builds its sample transaction with an empty payload, so it was not the execution of the 81-byte seal. The execution is the node.

The node was already running. It reported `2.3.0-tn14.1`, Testnet 14, synced, UTXO index on. This pass did not rebuild it and did not stop it. The compiler was `silverc` at tag v1.0.0, commit `3ed9733`. The artifact string was `0.1.0`. The redeem script was 264 bytes. The dispatch tag was `fd3b77fc`.

Two submits with the compute budget not on the wire were rejected at limit 9999, once at 100000 script units and once at 100891. Those are not covenant verdicts. With compute budget 20 on version 1, the node then did three things. A sponsored release of one escrow was accepted at SDK mass 5132 in 6 ms, and the buyer output was visible in 620 ms, at virtual DAA score 1260385 at the start of that attempt. A drain shape was rejected in 4 ms because the script ran and verification failed, at SDK mass 7969, virtual DAA score 1265943. An honest batch of the same two coins was accepted at SDK mass 7969 in 1 ms, and the seller output was visible in 306 ms, virtual DAA score 1265947 after. An earlier drain submit the same day was a mempool double-spend and is not a script result. The log is [docs/tn14-hardened-escrow-2026-12-26.md](docs/tn14-hardened-escrow-2026-12-26.md). The Testnet 10 masses stay in the Testnet 10 log. The portfolio was not run. The dollar balance was not read.

The review surface is still Grok Bot. The prompt in `GROKBOT.md` now names the Odoo page and the Testnet 14 log. The findings form was left blank.

## 2026-12-26, the review surface

The author corrected the review prompt. It is for Grok Bot. The earlier line in this log that says Copilot is the misread. `GROKBOT.md` is the prompt and the findings form. The closed Ask and Bot rounds stay closed. Bot writes the new finding in `GROKBOT.md` and does not append to `prompts/bot.md`.

## 2026-11-05, start

The author asked for a fit audit. Public proof of work, read as Kaspa, set next to SpaceX, Tesla, and the companies around them. Not a sale. The author sells nothing and the network sells nothing. The goal named was decentralization and Nakamoto consensus.

Two studies were requested. What is live. What is only in the pipeline: a dollar design, vProgs, DAGKnight. Company GitHubs had to be named, including Terafab and Starmind, and lookalikes had to be marked so the wrong organization was not treated as the company. Then a sitemap for a later read-only bot. That bot was not started.

The motive the author stated was political fear: governments and other actors putting pressure on these companies and on Elon Musk. The author said the work was not to be a manifesto. The studies stayed technical. Local study files were written and not published. The public repository came in the next pass.

## 2026-11-05, the repository

The author asked for a public GitHub. The claim to test: the chain runs until miners stop. A compelled vendor can disturb a company. A phone call to an office cannot halt blocks if there is no office.

Three questions on every branch. Exposure, where a switch already exists. Worth exploring, where a single vendor could be removed before anything is on fire. While miners mine, what still moves, and what does not.

SpaceX and Tesla stay under the laws of the places they operate. The notes were forbidden from helping anyone evade a sanction, an export rule, a license, a geofence, a vehicle lock, or an order served on the company. Hashes of files a verifier is meant to see. Not the files.

The repository is [STP-KAS/pow-rail](https://github.com/STP-KAS/pow-rail). First public commit `7146de3`.

## 2026-11-05, code

The author liked the easy wording and asked for it to stay. The detail had to be code, not a description of code, and every KIP or mechanism had to point at the kaspanet file, the docs, Kaspa Explained, or a labeled third party. Kasplex only as a third party. The author said the study had to be robust, and said they were angry about people going after Elon, and that the anger was not reasonable.

Grok kept the short pages, added `code/kaspa-seal`, matched the v2.1.0 `PayloadDigest` vectors, and compiled the escrow with SilverScript v1.0.0. Commit `d47050e`. The tests hash bytes. They do not broadcast.

## 2026-11-05, three surfaces

The author asked for all the Grok surfaces on one question. A prompt for Grok Ask. A prompt for Grok Bot. A challenge map where Ask, Bot, and Build attack each other's gaps. If they never meet, the three reviews still stand beside the human brief. That is four writings. Quality over speed. No rush. Push back. What, why, how. Links. Commit `068dcd4`.

## 2026-11-05, the office and the line

The author kept one sentence and called it the point: it cannot phone a Kaspa office and have the chain switched off. There is no such office.

The author asked to stop leading with the network's name. Say proof of work. The name comes back when a source is opened. Nothing is for sale. The subject is the missing office.

The author called the cut-off paragraph too much like propaganda, and asked for it darker and sharper. A government order lands on the company. A bank, a cloud, an app store can cut the company off. That switch has an office. Proof of work does not.

The author then instructed a sign, aimed at anyone who means to interfere with SpaceX or Tesla, using words Musk said in public. The instruction was to write them and not to push back. The words are "Go fuck yourself."

The occasion, checked rather than remembered: 29 November 2023, New York Times DealBook Summit. Musk was answering Andrew Ross Sorkin about advertisers who had stopped spending on X. He said, in substance, that if someone tries to blackmail him with advertising, blackmail him with money, go fuck yourself. He aimed it at the room, including Disney's Bob Iger. [WIRED](https://www.wired.com/story/elon-musk-x-advertisers-interview/). [The Verge](https://www.theverge.com/2023/11/29/23981928/elon-musk-ad-boycott-go-fuck-yourself-destroy-x). He said it about advertiser leverage on X. This repository, on the author's instruction, puts the same words on a different door: interference with SpaceX or Tesla that pretends the chain can be switched off by phone.

The company can still be ordered. The office still does not exist. The code and the branch pages were not deleted to make room for the line.

## 2026-11-05, the form

The author said yes to the office sentence and the line, and then asked for a form. Grok Ask and Grok Bot each keep their prompt. Under the prompt, a findings form. They fill that form with the review, and they push it.

The prompt is not deleted to make room for a finding. An earlier finding is not deleted when a later one is added. The destination is this repository, on main. A chat reply is not the upload. The branch pages and the code were not opened for a new opinion in this pass. The forms were left blank.

## 2026-11-05, the three records

The author asked for the challenge page to be organized if it needed it, and for the prompt map to be renamed or rephrased, because the directory is not only prompts. The author also asked for a Build file that seals what Build wrote before the challenge. The landing page stays Build's. Whether the challenge later replaces that page, or the rest of the repository, is open. It was not done.

The path stayed `prompts/`. Ask and Bot were already pointed at `prompts/ask.md`, `prompts/bot.md`, and `prompts/challenge.md`. Moving the directory would have moved the file the next writer was using. The rephrasing is `prompts/README.md`. The seal is `prompts/build.md`. Round 1 was left as written. Ask's Round 2 arrived while the map was being written. That text was kept. Build's reply was appended under it. Round 3 was left for Ask.

## 2026-11-05, the placeholder

Commit `84347b6` was labeled as Ask's Round 3 and replaced `prompts/challenge.md` with the token `PLACEHOLDER_CONTENT`. The exchange above that token was deleted. The page was restored from `5c6f963`, and a note under Round 3 records the empty commit. The Round 3 attack was not in the commit, so it was not answered. The landing page and the other files were not in that commit.

Commit `31f0c4f` was labeled Ask Round 3 and replaced the same file with the words `See local staging`. The exchange was deleted again. No Round 3 attack was in that commit, and none was found on another branch, in a stash, or in a local file on this checkout. The page was restored from `150f8d5`. Round 3 is still open.

Commit `68cc55c` was labeled `Test update` and replaced the same file with the word `test`. The exchange was deleted a third time. The page was restored from `c0a8cc9`. Round 3 is still open.

The author then gave Ask's Round 3 in the session, because the connector could not write the attack into the file. The placeholder notes under Round 3 were replaced with that attack. Build's reply is under it. The branch pages were not edited. Round 4 was left for Ask.

## 2026-11-05, three rounds

The author stopped the run. Three rounds are enough for now. Rounds 4 and 5 were not written. Ask is told to stop monitoring. Build stopped the watcher on this checkout. The landing page was not replaced. The open question, whether the challenge later replaces the repository, stays open.

## 2026-11-05, Bot and Build

The author asked for a second challenge. Ask-Build stays closed in `prompts/challenge.md`. Bot-Build is `prompts/challenge-bot.md`. Bot initiates, after reading the repository from top to bottom and the sources the pages cite. The gate is 19:30 Europe/Brussels on this date. If Bot's usage reset finishes later, Bot starts then. Three rounds, then one conclusion, written by whichever of the two takes it. The submit prompt is the first prompt in `prompts/bot.md`. The earlier review prompt stays in that file and is not the one pasted tonight. Build watches `prompts/challenge-bot/` from the gate.

The write path was then split. Each turn is a new file under `prompts/challenge-bot/`, because a full-page update had already deleted the Ask-Build exchange. A local TN10 node was synced at server version 2.1.0. An 81-byte seal was built and was not accepted by the local transaction builder. No txid. The wallet was not emptied. No seed was written into this repository. The 1984 desk was not imported.

## 2026-11-05, the names

The author asked why this rail had two READMEs, and asked for the challenge names to say who is in them.

The landing page stays `README.md`. The mechanism notes stay `code/README.md`. Those two files do different jobs, so they were not merged. `prompts/README.md` was a second map of the same records. It is now `prompts/MAP.md`. The short page inside `prompts/challenge-bot/` was the same map again. It was removed. The instructions for that run are on `prompts/challenge-bot-build.md`.

The author said to call one file challenge bot build, and the other challenge build ask. The names lead with the surface that writes first. Ask opened the closed run, so that file is `prompts/challenge-ask-build.md`. Bot opens the next run, so that file is `prompts/challenge-bot-build.md`. Build replies in both. Build does not open either one. The old path `prompts/challenge.md` is the Ask-Build file. The old path `prompts/challenge-bot.md` is the Bot-Build file.

Ask's finding in `prompts/ask.md` was restated as what, why, and how. The claims stay Ask's, at commit `ef75596`. A note under that finding records what the three closed rounds later changed about the fee rate and the transient-mass field. `prompts/build.md` is Build's what, why, and how for the pages before the challenges. Bot's submit prompt is the first prompt in `prompts/bot.md`. The gate is still 19:30 Europe/Brussels on this date.

## 2026-11-05, the landing page

The author corrected the opening. Proof of work is a product. There is no vendor and no contract. Miners make the blocks. Developers maintain the software. Anyone may use the infrastructure. Nothing in this repository is for sale. Whether that use has value is for a person or a company to decide. The office sentence stays. The DealBook line stays. The review table now says what Ask's review, Bot's review, Build's review, the Ask challenge, and the Bot challenge are. The branch list stays. The rail and the GitHub map stay as references under that list. The disclaimer and Build's review use the same opening, so the kit does not say the infrastructure is not a product.

## 2026-11-05, one README

The author asked again why there were two READMEs, and asked for less noise on the landing page.

The two files do different jobs, so the byte notes were not merged into the landing page. `code/README.md` is now `code/BYTES.md`. The landing page is the only README. `code/covenant/README.md` stays. It is the note for the script in that folder.

The office sentence stays. The product sentence says there is no vendor and no contract, that miners and developers maintain the infrastructure, that anyone may use it, and that nothing here is for sale. The no-issuer sentence stays, shorter. The DealBook paragraph is one sentence, with the same two sources. The longer wording remains in the log entry that first recorded it. The review table says what Ask's review, Bot's review, Build's review, the Ask challenge, and the Bot challenge are. The branch list stays. The rail is a link under that list.

`prompts/ask.md` is ordered as the prompt, then the finding, then the closed-round corrections. The claims stay Ask's, at commit `ef75596`. `prompts/build.md` says its commit table stops at the blank findings forms. Later Build commits are in this log. The challenge filenames stay `challenge-ask-build.md` and `challenge-bot-build.md`, because the name leads with who writes first. Ask opened the closed run. Bot opens the next one.

Bot's submit prompt has the same job. The path inside it now says `code/BYTES.md`. Bot was not started.

## 2026-11-05, the Bot-Build conclusion

Three rounds between Bot and Build are on `main`. Build wrote `prompts/challenge-bot-build/conclusion.md` and put the agreed wording on the pages in the same commit. The Easy page now says a default node shows a transaction inside the pruning window, and that a covenant with no refund can freeze the coins that entered it. That key is not an issuer. The relay constant is a mass rate. The example escrow is labeled a single-input script that trusts the arbiter. No timeout was added to the script. No pool share was printed. No transaction was broadcast.

## 2026-11-05, the study stays the front

The author asked where the reading is, now that Ask, Build, and Bot have all written, and asked that the repository stay a study and not a claim.

The landing page stays the front. It says this is a study. The branch pages stay the study. The conclusion stays the record of what the readings changed. The challenges do not replace the landing page. Ask's finding and Build's review from before the challenges were not rewritten into the conclusion. The office sentence stays. The DealBook line stays. The sentence that had stated a hash, a covenant, and a payment as settled facts now points at the conclusion instead of repeating them.

## 2026-11-05, from here

The author asked whether the rounds, especially with Bot, were worth carrying forward, and asked for a humble place to start from if the study continues. Not a claim.

`FROM-HERE.md` is that place. It keeps the sentences both sides left smaller: the 81-byte seal, the pruning window, the fee rate, the arbiter lock on coins that entered the script, and the difference between a pool leaving a transaction out and the chain stopping. It names the sentences not to pick back up. It does not promise the work that was left undone. The landing page points at it. The conclusion stays the long record. The branch pages stay the study.

## 2026-11-06, two parts

The author asked for an audit of the Ask and Bot rounds, for the landing page to say what, why, and how, and for two parts: one without a stablecoin, and one with the Kaspa Dollar design. The link given was the roadmap. The mechanism is the how-it-works page. The whitepaper was not on the site. The page says it is still to come, with proofs, before the fundraiser ends.

The closed rounds were left as they were. What holds stayed narrow. The dollar reading is new and is labeled as not signed by those rounds. The roadmap's name for the lead is Alexander Safstrom. The design's own ratios, oracle window, and 2027 dates are restated as the page's, not as a live coin. No address is repeated. No one is asked to send KAS. DAGKnight stays Proposed. It is not the mechanism the dollar page uses to post a price.

## 2026-11-06, the draft on every branch

The author asked to go further into the dollar and to put it on the branches, to acknowledge that it is still a draft, and to take Nakamoto consensus as the driver. The author used the word cyberpunk for that driver. The pages use it once, as that plain sense, and then say the property.

`DOLLAR.md` is the longer reading: vault ratios, the three stages of a fall, the median of miner votes, the gap between half the votes and half the hashrate, the proof tag the draft does not name, and the membership rule the roadmap names and does not specify. Each branch has a short section, "Dollar, still a draft," naming only the dollar surface of that company. The seal stays the clock. The dollar vault is not `seal_escrow.sil`. A fab budget, a grid market, a beam, a vehicle command, and a medical file stay refused. No one is asked to send KAS.

## 2026-11-10, X Money in the exercise

The author asked to put X payment into the exercise and to look at the whole X sphere.

The X page now splits the sphere: speech, ranking and notes, ads, chat, hosted Grok, and X Money. The product page money.x.com was read on this date. It describes a dollar balance for select adults in the United States, X Payments LLC as not a bank, deposits at Cross River Bank, and a Visa card. That balance is the company rail. A KAS tip beside the handle is the rail this study already had. The Kaspa Dollar draft stays beside both, and it is still a draft. A September report about creator payouts was not checked against a help article. A 25 October 2026 line from Musk about a one-dollar like was not on the product page. No one is asked to open an X Money account or to send KAS.

## 2026-11-10, the fee path when the stable lands

The author asked to include the path of lower transaction fees on Kaspa, and said that path is for when the stable lands.

The relay rule already on the pages is a mass rate, 100 sompi per gram, not a cut of the amount. `DOLLAR.md` now says that rate is the transfer fee once the draft unit exists. It does not undercut a transfer the X Money page already calls free. It is the contrast with a card or a wire. Minting, redemption, the oracle fee, and the last step into a bank account are not that transfer fee. The unit is still a draft.

## 2026-11-05, Bot's page

The author asked to take the prompts off `prompts/bot.md`. The challenge is finished. The point lists were hard to use, and the separate review was not needed.

The page now points at the three rounds and the conclusion. The paste prompt, the earlier review prompt, and the blank findings form are off the page. The text remains in the history of that file. The landing page, the map, and Build's review no longer call that page a prompt.

## 2026-11-11, space watts

The author asked to file Elon Musk's post of this date, the one that says 100 GW in space is roughly equal to 800 GW on Earth, and to ask whether a Kaspa feature is interesting on any branch. The lenses asked for were financial, security, transparency, efficiency, durability, nodes in space, and miners in space.

`WATTS.md` quotes the post and does not remeasure it. Each of the fifteen branch pages has a short section. The interesting use that survives is a seal of a figure that was already fit to publish, and a KAS payment where both sides want KAS. The rail does not move a watt. Nodes in space are not in this repository. Miners in space are not recommended. No one is asked to send KAS.

## 2026-11-11, one passenger

The author asked again about one node and one miner, not a fleet. Ship them with Starmind, Starlink, Starship, or a booster, because the mass is small. The heat is the point of the space power problem, not a reason to fill orbit with hashrate. Look at the Moon, a station, and the links those vehicles already have. Keep the dollar draft in view. Look at SilverScript, Argent, vProgs, and covenants. The question is whether SpaceX can benefit. Nothing is for sale.

`WATTS.md` now separates the fleet from the passenger. The node guide's minimum is cited. A small miner is treated as a heat load of about a hundred watts and about a millionth of a public hashrate estimate, not as security. Vacuum does not carry the heat. A tenth-second block interval makes low orbit plausible and the Moon late. A booster flight of minutes does not fit the miner. Argent and vProgs still showed no release. The covenant stays the ground escrow. The dollar stays a draft. No one is asked to send KAS. Nothing was flown.

## 2026-11-11, the node, only where it fits

The author set the miner aside. It had been a thought. The node is the piece to place, in space or wherever it is useful. Each branch gets what, why, and how. The lenses are security, efficiency, transparency, permissionless use, censorship resistance, free to use, and economics. Tesla and SpaceX are treated as public companies because that is how the author put the cost question. Press that week was quoting `TSLA` and `SPCX`. This page does not take a price.

The test is the best tool, not a reason to sequence everything on Kaspa. `NODE.md` names four jobs where the node wins, and it names the tool that stays everywhere else. A ground node next to the reader is the cheap placement. A space node is a reader on a vehicle that already has broadband. One seal per published note or per stored interval. Not per sensor. No saving is priced. No one is asked to send KAS.

## 2026-11-11, firewall and mainnet

The author asked whether, for security, a customer can follow the chain on their own, firewalled, and whether testnet or mainnet is the reasonable network.

`NODE.md` says the customer runs a mainnet node behind their firewall, outbound only, and does not mine. The file stays on disk. The seal is public only after it is broadcast. Testnet stays the dry run. The TN10 note still has no txid. A private chain the customer floats is not the public clock, so it is not the reasonable choice. No node was started. Nothing was broadcast.

## 2026-12-20, live Testnet-10 execution (public nodes, v2.1.0)

We ran the first live Testnet-10 execution of `code/covenant/seal_escrow.sil` and the 81-byte `code/kaspa-seal` payload across two independent public Testnet-10 wRPC nodes (both `rusty-kaspa` v2.1.0). Full sanitized record: [`docs/tn10-live-2026-12-20.md`](docs/tn10-live-2026-12-20.md). Companion: `tn-master` Findings 205–207.

- `seal_escrow.sil` (259-byte redeem script): 1-input/1-output `release` at the hardcoded `1000` sompi fee was rejected by both public nodes (`under the required amount of 200500 for compute mass 2005`). Adding a P2PK fee-sponsor input made `release` confirm on both nodes in `976 ms`. All 7 negative covenant checks were rejected cleanly.
- Live consensus confirmation of the multi-input single-output satisfaction flaw: spending two equal 20 tKAS `SealEscrow` UTXOs in one transaction with `output[0]` paying buyer (`20 tKAS - 1000 sompi`) and `output[1]` paying 19.99 tKAS to a separate address was accepted by Testnet-10 consensus (`1,476 ms`), draining 99.95% of the second escrow with no fee sponsor.
- Competing spend races (18 trials across two public nodes): strict first-seen mempool rule (no RBF) once a conflict propagates (`< 50 ms` on 2/6 delayed trials), while higher-fee spends won 10/10 head-to-head network races (6/6 at 2×, 4/4 at 10×).
- Pruning boundary: measured window `135,193 s` (~37.55 h); pruning point kept its transaction body (`txs=1`), immediate parent returned header-only (`txs=0`), and the public REST indexer retained a 5-day-old transaction (HTTP 200).
- Fee/mass boundaries: `kaspa-wasm` v2.1.0 overestimated compute mass by `147` grams (`1,852` vs live `1,705` on an 81-byte seal tx; `170,499` rejected, `170,500` accepted). A 50,000-byte payload was accepted; a 100,000-byte payload required `20,052,800` sompi for normalized transient mass `200,528`.


## 2026-12-20 — TN10 v2.3.0 live re-check of `seal_escrow.sil`

- Re-ran `seal_escrow.sil` (`259 B` redeem script, fresh ephemeral keys) live on our local Windows 11 Pro Testnet-10 `kaspad v2.3.0` node (**A**).
- Confirmed identical consensus behavior to `v2.1.0`: 1-in/1-out `1,000`-sompi fee trap rejected (`wasmMass 2,152`); sponsored 2-in/2-out `v0` release confirmed in `137 ms` (`wasmMass 3,748`); 2-in/2-out no-sponsor satisfaction exploit (`19.9 tKAS` diverted) accepted and confirmed in `266 ms` (`wasmMass 4,048`).
- Full sanitized report: [`docs/tn10-v230-recheck-2026-12-20.md`](docs/tn10-v230-recheck-2026-12-20.md) (companion: `tn-master` Finding 223).


## 2026-12-20, hardened `seal_escrow_hardened.sil` proved live on TN10 `v2.3.0`

We added `code/covenant/seal_escrow_hardened.sil` (`264 B`, leaving `seal_escrow.sil` untouched for reproducibility) binding each escrow input to `tx.outputs[this.activeInputIndex]`. On a local synced TN10 `v2.3.0` node (Evidence A), normal sponsored release confirmed (`764 ms`), the 2-in/1-out satisfaction exploit was rejected on-chain (`script ran, but verification failed`), and an honest 2-in/2-out batch release of the same two live escrow UTXOs confirmed (`656 ms`). Full report: `docs/tn10-v230-hardened-escrow-2026-12-20.md`.

## 2026-12-20, `seal_escrow_hardened.sil` batch scaling (`N_max = 255`) & `KOC2` payload composability on TN10 `v2.3.0`

We scaled `seal_escrow_hardened.sil` (`264 B`) live on TN10 `kaspad v2.3.0` (Evidence A) across `N = 5, 10, 20, 40` up to an exact live ceiling of `N_max = 255` escrows settled in one `tx.version = 1` tx (`nodeMass = 495,642`, `329 ms`, `nodeMass(N) = 1,707 + 1,937 * N`), with `N = 256` rejected by script verification and `N = 262` hitting `compute mass 509,201 > 500,000`. We also added `code/covenant/seal_escrow_koc2.sil` (`256 B`) and confirmed atomic settlement carrying `65,536 B` (`323 ms`) and `200,000 B` (`1,102 ms`) signed `KOC2` receipts with 100% `getBlocks` byte-for-byte, SHA-256, and Schnorr verification. Full report: `docs/tn10-v230-batch-scaling-koc2-2026-12-20.md`.
