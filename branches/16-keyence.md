# Keyence

Experimental. Not advice. Not a claim that Keyence uses any of this. Not an offer to Keyence.

**27 December 2026, working branch `study/tn14-branch-sims-2026-12-27`.** Twenty inspection seals, one native payment, and one draft-labeled native payment for this page were mined on Testnet 14. The map is [the 27 December rail map](../docs/branch-rails-2026-12-27.md). The counts are [the workload log](../docs/tn14-branch-workloads-2026-12-27.md). Keyence does not use or endorse Kaspa. The image and the point cloud stay off the chain. vProgs were not called. Kaspa Dollar was not minted. This branch does not replace `main`.

Keyence is the Japanese company the desk asked to be read at the same standard as the SpaceX, Tesla, and Odoo studies. Speech-to-text had rendered the name as Kiyans. The company page says キーエンス, Keyence Corporation.

Pass date: 26 December 2026. Primary pages opened that day: [company](https://www.keyence.co.jp/company/), [profile](https://www.keyence.co.jp/company/profile.jsp), [business](https://www.keyence.co.jp/company/business/). A GitHub search for an official organization did not find one. Third-party PLC socket code is not the company.

## What the company is

| Item | Fact | Source |
| --- | --- | --- |
| Name | 株式会社キーエンス, Keyence Corporation | [Profile](https://www.keyence.co.jp/company/profile.jsp) |
| Founded | 27 May 1974 | Profile |
| President | 中野 鉄也 | Profile |
| Listing | Tokyo Stock Exchange, Prime. Code 6861 is on the stock information page, as of 20 March 2026. The profile page states the Prime listing and does not print the code. | [Profile](https://www.keyence.co.jp/company/profile.jsp), [stock information](https://www.keyence.co.jp/investor/en/stock/info.jsp) |
| Capital | 30,637,540,000 yen | Profile |
| People | 12,784 consolidated, as of the March 2026 period | Profile |
| Offices named | Head office and laboratory, Higashinakajima, Higashiyodogawa, Osaka. Tokyo laboratory, Odaiba. | Profile |
| Work | Sensors, measuring instruments, image-processing equipment, control and measurement equipment, analysis equipment for research, business information equipment | Profile and [business](https://www.keyence.co.jp/company/business/) |
| How they sell | Factory-automation manufacturer. Direct contribution to customers' production, described as 46 countries, 250 sites, and 400,000 manufacturing companies | Business page |
| Their own figures | Operating margin 51.0 percent for the year to March 2026. About 70 percent of new products called a world first or an industry first. Average growth over 10 percent for 25 years, as of that fiscal year | [Company](https://www.keyence.co.jp/company/) numbers block |

The business page states the company's line in its own words: create added value that was not in the world, and solve the customer's problem through the product. The about-us studies of SpaceX and Tesla use the same test. The product is the solution. The coin is not the product.

This pass did not open the securities filing. A third-party profile quotes a revenue figure for the year to March 2026. That figure stays on that profile until the filing is read. The margin and the headcount above are the company's own pages.

## Who builds, and who uses

Keyence builds the instrument and sells it directly. The user is a factory: automotive parts, semiconductor and electronics, machinery, chemistry, pharmaceuticals, food, as the business page lists them. The switch that can stop the work sits at the vendor, because the vendor is the sales desk, the shipping desk, and the application engineering. A customer who is ordered to drop a supplier drops Keyence. A Keyence office that is ordered to stop a shipment stops that shipment. There is no reading here in which a public chain replaces that desk.

No public company GitHub turned up in this pass. Flight software at SpaceX was already absent from the six-repository organization. Keyence is one step further: the instruments are the product, and the protocol a PLC speaks is not a covenant. Community code that opens a socket to a Keyence PLC is a hobby or an integrator's tool. It is not a Keyence release, and it is not a Kaspa integration.

## Where a rail can sit beside the work

The same three solutions as the other branches. Each one assumes the file or the payment already exists in the factory's own system.

**A hash of a record the customer is allowed to see.** A calibration sheet, a lot measurement, or an inspection summary can be hashed and the hash sealed in 81 bytes. The image, the drawing, and the point cloud stay off the chain. Export-controlled measurement data does not get a second copy on a public network. After the pruning point, a default node may keep only the header. The verifier needs a copy that was kept. The hash does not restore a lost file.

**A payment both sides already want in KAS.** Two parties who want KAS can settle a spare-parts invoice without an acquirer. The fee is the mass rate. A supplier who wants yen is not served by that sentence. The fiat door is larger than the chain fee. This desk has not built the yen pool.

**A timestamp beside a book the company already keeps.** Keyence does not publish an ERP in this study. A customer who already runs one, Odoo or another, can anchor a journal hash the way the [Odoo page](17-odoo.md) describes. The anchor proves the bytes existed. It does not make the measurement true, and it does not replace the instrument.

The dollar draft, if it ever exists as a coin, would change only the unit of that invoice, between holders of the unit, with no company freeze key. The [portfolio](../PORTFOLIO.md) question is the same invoice with more than one unit. Neither is a Keyence payment module. Neither flies a sensor.

## What was checked on the rails

| Rail | Use beside this company | State |
| --- | --- | --- |
| 81-byte seal, native lane | Hash of a calibration or lot file | Built in this repository. Live Testnet-10 execution is the 20 December log. The 26 December Testnet 14 log hashes a sentence, not a Keyence file. |
| Hardened escrow | Arbiter, document hash, one output per input | Testnet-10, v2.3.0, 20 December, and Testnet 14 on 26 December. The later log is [the escrow note](../docs/tn14-hardened-escrow-2026-12-26.md). An arbiter is a person. A person can be ordered to sign or to refuse. |
| KCC-20 | A batch token, if a business wants a transferable lot record | Final as a layout. Not a dollar. Not tested here against a Keyence lot. |
| Argent DEX | A swap of two covenant assets | Example code. No tag. Not a parts catalog. |
| Shorless | A hash-based wallet for KAS | Announced 7 December 2026. Not an integrator for a PLC. |
| PQAI / Testnet 14 | Later signature schemes | Proposed. The escrow log on that network still used Schnorr. It was not a Keyence file and not a SPHINCS+ spend. |
| Kaspa Dollar | A draft unit with no issuer freeze | Design and a reported fundraiser. Not a coin in v2.3.0. |
| Portfolio | This desk's further question | Not built. |
| DAGKnight, vProgs | Faster ordering, proved programs | Not in the v2.3.0 release. |

## What the rail will not do

- It will not replace a sensor, a vision system, a laser marker, a microscope, or a safety PLC. Those decide a physical fact in the factory's own cycle time. A block is the wrong clock for that decision.
- It will not keep a product certified, a drawing exportable, or a shipment lawful. Keyence and its customers stay under the laws of the places they operate.
- It will not stop a direct-sales desk from being the off switch for a Keyence product. The chain's off switch is the miners. The product's off switch is the company.
- It will not hide an inspection image. Seal the hash. Keep the file.
- It will not make yen settlement cheap. The chain fee is the mass rate. The bank door is the larger cost.

## Standing rules, applied

The solution is the hash, the payment, or the timestamp. The coin is not what this page is offering Keyence. Native KAS is the unit until a draft unit exists in the node a person actually runs. Pay with a QR code, a `kaspa:` URI, or a pasted transaction id. Never a seed. Testnet figures stay on the testnet that produced them. This page prints none of this desk's hosts and none of Keyence's customers.

Label: the company facts in the table are the pages named, read 26 December 2026. The fit is **C**, a reading, not a trial.
