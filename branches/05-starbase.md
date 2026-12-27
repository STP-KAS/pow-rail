# Starbase and the factories

> **26 December 2026.** The company reading below is the November pass. The rail, the dollar draft, and the portfolio question moved. Read [the rail](../RAILS.md), [the dollar](../DOLLAR.md), and [the portfolio](../PORTFOLIO.md) before this page. Nothing on this page was tried at the company.

> **27 December 2026, working branch `study/tn14-branch-sims-2026-12-27`.** Testnet 14 mined the seals for this page. Native payments, where the [workload log](../docs/tn14-branch-workloads-2026-12-27.md) lists them, were mined too. The map is [the 27 December rail map](../docs/branch-rails-2026-12-27.md). No company named here uses or endorses Kaspa. vProgs were not called. Kaspa Dollar was not minted. The November reading stays. This branch does not replace `main`.


Starbase, the Hawthorne and other factories, and the supplier web around them are manufacturing branches. They buy parts, run tests, move hardware across borders, and keep inspection records for years. Almost none of that code is public. The exposure is the vendor in the middle of the record and the vendor in the middle of the payment.

## 1. Exposure

A customs authority can hold a crate. That is the state's border, and a chain will not open it.

A supplier's bank can be cut off from correspondent dollars. The part can be finished and the invoice stuck. That happens to manufacturers in contested payment corridors, and it does not require a special rule aimed at rockets.

An ERP tenant, a quality-system host, or a lab-report portal can be suspended. The inspection happened. The PDF lived in one vendor's account. If that account closes, the insurer, the customer, and the other factory are arguing from memory.

A single sign-on provider can lock the workforce out of those portals in one country. The tools on the floor still exist. The records do not open.

## 2. Worth exploring

Seal the hash of an inspection pack, a non-conformance report, a calibration certificate, or a shipment's packing list at the moment the parties accept it. Each company keeps the file in its own system. The digest is the common object. When a portal is down, any party with the file can show it is the file that was accepted, because the digest is on a network none of them operate.

Use one lane if the volume of seals ever justifies a proof. A factory does not need its own chain.

KAS escrow is a possible settlement for a small supplier who already wants KAS and cannot get a reliable dollar wire. It is a bad fit for a large purchase order priced in dollars. Do not pretend a volatile coin is a treasury policy. The improvement to explore is the **record**, first, and the **payment**, only where the bank rail is the thing that actually fails.

## 3. While miners mine

The accepted digest cannot be unpublished by the ERP vendor, the cloud region, or a ministry that compels that vendor. A later file is a new hash, and both orders are visible. That is the protection: not secrecy, but the inability of one office to rewrite the sequence.

The factory can still be fined, permitted, or closed. The rail does not employ the line.

## Dollar, still a draft

The small supplier payment is the dollar surface. Where both sides want a dollar unit and not a raw KAS balance, [Kaspa Dollar](../DOLLAR.md) is the draft of that unit, collateral still KAS, vault still not this page's escrow. The inspection hash stays 81 bytes. Drawings stay off the chain. A purchase order in a bank stays in that bank until the draft is code and the parties choose it. The design does not move the crate. The design is a draft. It is not a coin yet.

## Space watts

An inspection record the parties already keep can be sealed, if the factory is building hardware for either architecture. The chain does not weld or test a radiator. The post is in [WATTS.md](../WATTS.md). Whether a node is the best tool on this branch is [NODE.md](../NODE.md).

## What this rail does not do

It does not move the crate, stamp the passport of an employee, or store drawings that are export-controlled. Hash in, file stays home.

## Detail

The common object is one inspection hash.

```rust
let payload = kaspa_seal::seal_file(
    kaspa_seal::Branch::Starbase,
    kaspa_seal::Kind::Inspection,
    inspection_pack,
);
```

Each company keeps the PDF. Any of them can broadcast the 81-byte payload. The bytes 17..49 are the unkeyed BLAKE3 of the pack. A later pack is a later hash. Both can sit in the accepted sequence. Deleting one requires a history the header commitment does not offer an admin key for. The commitment is [KIP-21](https://github.com/kaspanet/kips/blob/master/kip-0021.md) `SeqCommit`, stored in `accepted_id_merkle_root`, over lane tips plus miner payloads. A factory does not need its own lane until someone proves that lane. The native subnetwork already orders the transaction. Mainnet's cap is 50 lanes per block, so a lane per building would be the wrong reading of [`DEFAULT_LANES_PER_BLOCK_LIMIT`](https://github.com/kaspanet/rusty-kaspa/blob/01b532e8b553523216471682649693af92f0fd16/consensus/core/src/config/constants.rs#L97-L100).

A small supplier who already wants KAS can use [`seal_escrow.sil`](../code/covenant/seal_escrow.sil). The constructed document hash is the packing-list hash. The script will not release the coins onto a payload that carries a different hash. The amount is this input's value minus the fee written in the script. A purchase order priced in dollars is not rewritten into that script. The script's 1000 sompi is the upstream example's number. `DEFAULT_MINIMUM_RELAY_TRANSACTION_FEE` is 100_000 sompi per kilogram of mass, which is 100 sompi per gram ([`mining/src/mempool/config.rs`](https://github.com/kaspanet/rusty-kaspa/blob/01b532e8b553523216471682649693af92f0fd16/mining/src/mempool/config.rs#L17-L20)). 1000 sompi is that product at 10 grams. The script is a single-input example that trusts the arbiter. It checks `tx.outputs[0]` only, does not count outputs, and has no timeout. Two equal coins that share the arbiter, one party key, and the document hash can both be satisfied by one output of value minus 1000.

Drawings that are export-controlled are not `inspection_pack`. The layout is too small for them on purpose. The rest of the arithmetic is in [the code notes](../code/BYTES.md).
