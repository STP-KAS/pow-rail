# Testnet 14 workload runner

`tn14-workloads.mjs` is the script behind [the 27 December workload log](../../docs/tn14-branch-workloads-2026-12-27.md). It talks only to a node the operator already runs. It refuses any network id other than `testnet-14`.

The [disclaimer](../../DISCLAIMER.md) covers every summary this script writes.

## Environment

Required:

- `TN14_RPC` — node URL. This file sets no default.
- `KASPA_WASM` — path to `kaspa.js` from the `v2.3.0-tn14.1` SDK.
- `KASPA_WS_FROM` — a module path that can load the websocket package the SDK examples use.
- `SUMMARY_OUT` — path of the sanitized JSON summary.

Optional:

- `FUND_MODULE` — a module that exports `payTn10(address, sompi)`.
- `FUND_SOMPI` — sompi to fund before the split.
- `ONLY_PROBE=1` — read the node and exit.

Transaction ids are appended under the operating-system temp directory. They are not part of the public summary. The script exits if that summary still contains a 64-hex id, an address, an IP, or a home path.

`cargo test --offline` in `code/kaspa-seal` is the encoder check. The runner builds `seal-file` and uses it for the 81-byte payloads. The binary is gitignored under `target/`.
