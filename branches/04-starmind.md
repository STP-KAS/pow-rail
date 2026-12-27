# Starmind

> **26 December 2026.** The company reading below is the November pass. The rail, the dollar draft, and the portfolio question moved. Read [the rail](../RAILS.md), [the dollar](../DOLLAR.md), and [the portfolio](../PORTFOLIO.md) before this page. Nothing on this page was tried at the company.

> **27 December 2026, working branch `study/tn14-branch-sims-2026-12-27`.** Testnet 14 mined the seals for this page. Native payments, where the [workload log](../docs/tn14-branch-workloads-2026-12-27.md) lists them, were mined too. The map is [the 27 December rail map](../docs/branch-rails-2026-12-27.md). No company named here uses or endorses Kaspa. vProgs were not called. Kaspa Dollar was not minted. The November reading stays. This branch does not replace `main`.


Starmind is the name used in 2026 for a planned orbital compute constellation, distinct from Starlink broadband. Public reporting, not linked on this page, describes prototypes aimed at 2027 and a much larger build after that. No Starmind software repository was found. Nothing is flying under this note's evidence.

The problems on the critical path are power, heat, radiation, laser links, and launch mass. A terrestrial blockDAG does not run inference in orbit.

## 1. Exposure

The future switches are ordinary and geographic. A ground portal can be hosted in one country and ordered offline. An export rule can hold accelerators or a satellite. A cloud account can be the only place a customer submits work. A model-weight file can be swapped on a server, and the customer learns about it when the server says so.

None of those exist as an incident log yet. They are the shape of the system being described: many satellites, one operator, customers who are not that operator.

## 2. Worth exploring

**Weight-file seals.** When a model hash is fit to publish, seal it. [grok-1](https://github.com/xai-org/grok-1) is already a public file. A later orbital image that claims "this hash" can be checked against a digest that was ordered before the launch campaign, not against the operator's current website. The weights themselves stay where they are. The chain stores 32 bytes.

**Job receipts without prompts.** A customer and a provider can seal "request id H was accepted" and later "result digest R was published." The prompt and the completion stay off-chain. If a portal in one country is blocked, the receipt that the work was accepted is still on the rail. Delivery of the result still needs a path the customer can reach. The rail is the receipt, not the downlink.

**Lane per program.** A user lane is for a prover who will follow that program. This page names none. The native subnetwork already orders a seal. [KIP-21](https://github.com/kaspanet/kips/blob/master/kip-0021.md) separates lanes so a proof can follow one program's activity. The lane mechanism is live. The Starmind program is not.

vProgs would be the step where the receipt is a proved state transition rather than a bare hash. vProgs has no release. Design the hash now. Wait for a tag before calling it a computer.

## 3. While miners mine

A published weight hash and a job receipt keep their order if a ground website is seized or blocked. Miners do not know which company the hash belongs to, and they do not need to.

The satellite still needs a license, a launch, and a radio. A government that can compel SpaceX can still order the operator to stop radiating or to stop accepting customers. The chain continues. The service is the company's.

## Dollar, still a draft

A job priced by the hour is the dollar surface. [Kaspa Dollar](../DOLLAR.md) would let a customer and a provider name that price in a unit with no bank key, and the receipt hash would stay the clock. The prompt, the weights, and the downlink stay where they are. Redeeming the unit returns KAS. The design does not run inference, and it does not book a satellite. The design is a draft. It is not a coin yet.

## Space watts

This is the branch the 11 November 2026 post sits next to. A verifying node can ride the power and the link if one is the reader. The miner was a thought and is not needed. Kaspa does not supply the watts. The full reading is [WATTS.md](../WATTS.md). Whether a node is the best tool on this branch is [NODE.md](../NODE.md).

## What this rail does not do

It does not train models, cool chips in vacuum, or move bits over inter-satellite lasers. It does not put customer prompts on a public ledger.

## Detail

A published weight file and a job receipt are different kinds. The weight file is `WeightOrImage`. The receipt can name two hashes: the acceptance record, and the result digest.

```rust
let payload = kaspa_seal::encode_seal(&kaspa_seal::Seal {
    branch: kaspa_seal::Branch::Starmind,
    kind: kaspa_seal::Kind::Receipt,
    primary: kaspa_seal::document_hash(acceptance_record),
    aux: Some(kaspa_seal::document_hash(result_record)),
});
```

`document_hash` is unkeyed BLAKE3. `payload_digest(&payload)` is the keyed hash the version-1 id commits to. The prompt and the completion are neither argument. The result record is a digest the customer was going to publish, not the tokens.

[KIP-21](https://github.com/kaspanet/kips/blob/master/kip-0021.md) is the lane mechanism, and it is Active. Its own text says future KIPs may add vProg-based lanes without replacing the outer commitment. [kaspanet/vprogs](https://github.com/kaspanet/vprogs) had no release on this pass (master `f9b84a863a`, 28 July 2026, is the pin already recorded in [the rail](../RAILS.md)). Until a tag exists, the receipt is the hash above, on the native subnetwork unless a prover is actually following a Starmind lane. `user_lane_id` will build the 20 bytes. It will not make the program real.

[KIP-16](https://github.com/kaspanet/kips/blob/master/kip-0016.md) does not run inference. `OpZkPrecompile` (`0xa6`) verifies a Groth16 proof or a RISC0 succinct receipt, tags `0x20` and `0x21` only ([`tags.rs`](https://github.com/kaspanet/rusty-kaspa/blob/01b532e8b553523216471682649693af92f0fd16/crypto/txscript/src/zk_precompiles/tags.rs) at v2.1.0). A proof of that form can bind a program id and a public journal. It does not cool a chip and it does not see a prompt that was never a public input.

The orbital problems on the critical path are unchanged by any of these hashes. The code path is [the encoder](../code/BYTES.md).
