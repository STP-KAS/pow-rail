# Odoo

Experimental. Not advice. Not a claim that Odoo SA, the Odoo Community Association, a partner, or a customer uses any of this. Not an offer to them.

**27 December 2026, working branch `study/tn14-branch-sims-2026-12-27`.** Twenty receipt seals, one native payment, and one draft-labeled native payment for this page were mined on Testnet 14. The map is [the 27 December rail map](../docs/branch-rails-2026-12-27.md). The counts are [the workload log](../docs/tn14-branch-workloads-2026-12-27.md). Odoo does not use or endorse Kaspa. The database stays off the chain. vProgs were not called. Kaspa Dollar was not minted. This branch does not replace `main`.

Odoo is the company the desk asked to be read at the same standard as the SpaceX, Tesla, and Keyence studies. Speech-to-text had rendered the name as Udo. The company is Odoo SA. This page is the study. [kaspa-odoo](https://github.com/STP-KAS/kaspa-odoo) points here. The fork [STP-KAS/odoo](https://github.com/STP-KAS/odoo) stays `odoo/odoo` branch `20.0`. This pass did not patch a module.

Pass date: 26 December 2026. The about page was opened again that day. The OCA posts linked below were read earlier the same day and were not reopened in the recheck.

The author's brother runs a small restaurant that is an Odoo customer. That raised the question of whether a public proof-of-work rail can sit beside the database. It is an exploration. Odoo, a partner, or the customer may decide it is not useful.

## What the company is

The about page, opened 26 December 2026, states the counts below. It also names Grand-Rosière as headquarters, with research and development, and names other offices, including Louvain-la-Neuve, Antwerp, San Francisco, Gujarat, and Hong Kong. The page lists more offices than those.

| Item | Fact | Source |
| --- | --- | --- |
| Company | Odoo SA, Belgium | [About](https://www.odoo.com/page/about-us) |
| People | 8,000+ employees | About |
| Channel | 21,000+ partners | About |
| Users | 28 million, from a one-user company to enterprises of 300,000+ users | About |
| Applications | 50 main applications. Community counted as 1,500 active members and 50,000+ apps | About |
| Chief executive | Fabien Pinckaers, founder. The page says he still works in the software, marketing, and customer experience | About |
| Chief technology | Antony Lesuisse. The page says he oversees 200+ in-house developers and a community of 2,000 developers | About |
| Chief financial | Alessandro Mazzocchetti. Finance, legal, HR | About |
| Chief commercial | Sébastien Bruyr, direct and indirect channel. The page says about 600+ new implementations a year | About |
| License | Community is LGPL-3. Enterprise is paid | [odoo/odoo](https://github.com/odoo/odoo), [editions](https://www.odoo.com/page/editions) |

L'Echo published an interview with Fabien Pinckaers on 19 December 2026. This pass did not read past the headline. No valuation is repeated here.

## Who builds, and who uses

Four groups stand on one database. A note that names only the GitHub tree misses the people who can stop the work.

**Odoo SA** publishes the suite and sells Enterprise, Odoo Online, Odoo.sh, and the upgrade service. Those are off switches the company operates. A hash taken from a hosted database still depends on the host to keep producing it.

**Partners** are who a restaurant, a factory, or a subsidiary hires. They install, customize, and upgrade. A payment the partner cannot reconcile and explain to an accountant will not be used. The partner is the off switch for the customization.

**The Odoo Community Association** is a Swiss non-profit. Its homepage says it exists so the open-source suite can outlive a decision of the company, and it advertises more than 20,000 modules. The store at apps.odoo-community.org went online on 16 July 2026 with Akretion. OCA Days 2026 were 21–23 September in Liège. The 15 October 2026 board note sets a 2027 goal that still leaves a human accountable. OCA's 3 November 2026 reading of the Odoo 20 notes marks 341 of 687 items as Community, 90 as partly Enterprise, and 256 as Enterprise only. That split is OCA's. The post also says 16 of the Community items had existed for years as OCA modules. A feature the company has not shipped often starts as a community module.

**Customers** run the database. They care that an invoice, a lot, and a tax line survive an upgrade. Odoo 20 shipped in late September 2026. This pass did not diff `ir.access` against the older access models. An integration written for 19.0 is not a 20.0 module until someone ports it.

## Where a rail can sit beside the database

The same three solutions as the other branches. Each one assumes the record or the payment already exists in Odoo.

**A hash of a record the auditor is allowed to see.** An invoice PDF, a lot extract, or a UBL file can be hashed and sealed in 81 bytes. The file stays in the database. The hash proves those bytes existed. It does not repair a database that was altered before the hash was taken, and it does not enter the Peppol network.

**A payment both sides already want in KAS.** A provider can show a QR code or a `kaspa:` URI. The node, not an indexer alone, says the payment was accepted. The fee is the mass rate. The keypad can show euros. Settlement on the rail is KAS until a draft unit exists in the node the customer runs. The restaurant wants euros at the end of the night. A one to two percent conversion at the bank is larger than the chain fee. This desk has not built that pool.

**A timestamp beside a book the company already keeps.** Odoo already hashes journal entries inside the database. A periodic seal of the latest hash lets an auditor check the bytes without trusting the operator's clock. Sign and Documents are Enterprise. Hashing a PDF does not prove who signed it.

The dollar draft, if it ever exists as a coin, would change only the unit of that invoice, between holders of the unit, with no company freeze key. The [portfolio](../PORTFOLIO.md) question is the same invoice with more than one unit. Neither is an Odoo payment module. Putting a KSD journal in the database today would be a fiction. The unit is not in v2.3.0.

KAS uses 8 decimal places. Odoo stores currency rounding at 6 decimal digits. Book the display amount in the currency widget and store the sompi integer on the payment. Reconcile with the node's amount.

## What was checked on the rails

A code search for `kaspa` in `odoo/odoo` on 26 December returned Finnish strings that contain those letters. It did not return a payment module. The `20.0` addons directory listed 24 names beginning with `payment_`. This pass did not open each provider. The October audit of branches 18.0, 19.0, and 20.0 found no Kaspa integration and was not repeated line by line.

| Rail | Use beside this database | State |
| --- | --- | --- |
| KAS payment | A QR or a `kaspa:` URI, confirmed by a node | Live coin. No provider in community 20.0. |
| 81-byte seal | Hash of an invoice, a lot extract, or a UBL file | Built here. The file in the 26 December log is a sentence, not an Odoo extract. |
| Hardened escrow | Arbiter, document hash, one output per input | Testnet 10 on 20 December, and Testnet 14 on 26 December. The Testnet 14 log is [the escrow note](../docs/tn14-hardened-escrow-2026-12-26.md). It is not an Odoo test. The arbiter is a person. |
| KCC-20 | A transferable batch record, if the business wants one | Final as a layout. Not a euro. |
| Argent DEX | A swap of two covenant assets | Example code. No tag. Not a pricelist. |
| Shorless | A hash-based wallet for KAS | Announced 7 December 2026. A seed never goes in Odoo. |
| PQAI / Testnet 14 | Later signature schemes | Proposed. The escrow log on that network still used Schnorr. |
| Kaspa Dollar | A draft unit with no issuer freeze | Design and a reported fundraiser. Not a coin in v2.3.0. |
| Portfolio | This desk's further question | Not built. Not run on Testnet 14. |
| DAGKnight, vProgs | Faster ordering, proved programs | Not in the v2.3.0 release. |

## Gaps

Status is a gap, or something Odoo already does. Every Kaspa line is a possible design. None of it is a module in this desk's fork.

1. **Accepting KAS.** Gap. The payment framework is there. Third-party crypto providers exist on the Apps store. None found for Kaspa. A provider would show an address and an amount, then confirm when a node reports the transaction accepted. A node's mempool is not saved across a restart, so an unconfirmed payment has to be watched and sent again. Read the fee from more than one node and cap it. Stop if the node is dead.
2. **Amounts.** Handled for fiat. Gap for KAS, because of the 8-decimal and 6-decimal difference above.
3. **Journal inalterability.** Handled inside the database. A seal is extra evidence. It does not close the books.
4. **Lots.** Handled inside one company. A hash of a lot extract is for someone who already has the extract. It is not automatically the legal lot.
5. **Peppol.** Handled by Odoo. An anchor of the UBL hash does not enter that network.
6. **Between companies.** Gap on the rail. Two databases could each post the same KAS payment. The hardened escrow is the only condition this desk has executed. It needs an arbiter. An arbiter is a person a court can order.
7. **Signing.** Gap in community. Sign and Documents are Enterprise. Do not put the PDF on the chain.
8. **Point of sale and the website.** Gap for KAS. They use the payment framework. A QR on the receipt is the interface. No seed in the till.
9. **Conditional payment.** Gap. Delivery is still an Odoo fact. The chain does not see the pallet. Someone who can see the pallet has to sign, or the script has to key off a hash that person publishes.

## What the rail will not do

- It will not close the books, file VAT, or satisfy Peppol. Odoo and the accountant already do that.
- It will not upgrade a database from 19 to 20. The partner and OCA do that.
- It will not keep a customization running after the access models change. The module owner does that.
- It will not hide a customer list.
- It will not make a supplier accept KAS. That is their decision. The Keyence reading is [branches/16-keyence.md](16-keyence.md).

## Standing rules, applied

The solution is the hash, the payment, or the timestamp. The coin is not what this page is offering the restaurant. Native KAS is the unit until a draft unit exists in the node a person actually runs. Pay with a QR code, a `kaspa:` URI, or a pasted transaction id. Never a seed. No freeze means no issuer key over coins that never entered a script. A covenant can still lock what entered it. The unhardened drain is a bug, not a feature of that phrase. Testnet figures stay on the testnet that produced them.

Label: the about-page counts are the page, read 26 December 2026. "Still no Kaspa module" is **B**: the same public tree, not re-walked line by line. The fit of a rail beside the database is **C**, a reading, not a trial.
