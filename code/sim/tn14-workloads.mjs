/**
 * Testnet 14 workloads for the pow-rail study.
 *
 * The chain sees 81-byte seals, tKAS payments, a 0-sig-op script, and one
 * lock-time vault. Files named in the workload table stay in this process.
 * Kaspa Dollar is not minted. vProgs are not invoked.
 *
 * Required environment:
 *   TN14_RPC       node url the operator already uses
 *   KASPA_WASM     path to kaspa.js
 *   KASPA_WS_FROM  a module path that can require the websocket package
 *   SUMMARY_OUT    sanitized JSON destination
 * Optional:
 *   FUND_MODULE    module that exports payTn10(address, sompi)
 *   FUND_SOMPI     integer sompi to fund before the split
 *
 * This file has no host, no port, no key, and no address.
 * Stdout is redacted. Transaction ids are appended only under the OS temp
 * directory. A public summary that still contains a 64-hex id is refused.
 */
import { spawnSync } from "node:child_process";
import { appendFileSync, existsSync, mkdirSync, statfsSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { randomBytes } from "node:crypto";

const NETWORK = "testnet-14";
const SOMPI = 100_000_000n;
const COIN = 10n * SOMPI;
const FLOOR_RATE = 100;
const SEAL_WORKERS = 48;
const P2SH_COUNT = 24;
const CANARY_EACH = 5;
const DISK_FLOOR = 15n * 1024n * 1024n * 1024n;
const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const PRIVATE_DIR = path.join(tmpdir(), "tn14-pow-rail-sim");
const PRIVATE_LOG = path.join(PRIVATE_DIR, "evidence-private.jsonl");

const SEALS = [
  ["launch", "launch", "public-file", 20, "Public telemetry note. The file stays off the chain."],
  ["starlink", "starlink", "public-status", 20, "Published status sentence. No subscriber location."],
  ["starshield", "starshield", "unclassified-delivery", 6, "Unclassified commercial invoice. No tasking."],
  ["starmind", "starmind", "receipt", 20, "Job receipt text. The prompt stays off the chain."],
  ["starbase", "starbase", "inspection", 20, "Inspection pack sentence. Drawings stay off the chain."],
  ["terafab", "terafab", "inspection", 20, "Acceptance record. The recipe stays off the chain."],
  ["xai", "xai", "eval", 20, "Published system-card sentence. The prompt stays off the chain."],
  ["x", "x", "public-file", 12, "Published release file. Not a post, not a chat, not a balance."],
  ["vehicles", "vehicles", "public-file", 20, "Published recall note. No vehicle trace."],
  ["energy", "energy", "receipt", 20, "Meter interval row kept by the parties. Not a dispatch command."],
  ["optimus", "optimus", "public-file", 6, "Published spec sheet. No video and no command."],
  ["charging", "charging", "receipt", 20, "Session receipt after the session. The contactor stays local."],
  ["supply", "supply", "passport-extract", 20, "Packing-list extract the holder already keeps."],
  ["compute", "compute", "eval", 20, "Published system card. Gradients stay off the chain."],
  ["neuralink", "adjacent", "public-file", 1, "Already-public release note. No recording, no trial file, no firmware."],
  ["boring", "adjacent", "inspection", 20, "Inspection pack the parties already store. The permit stays with the city."],
  ["keyence", "keyence", "inspection", 20, "Calibration summary. No image and no point cloud."],
  ["odoo", "odoo", "receipt", 20, "Invoice extract. The database stays off the chain."],
];

const PAY_LABELS = SEALS.map((row) => row[0]).filter((name) => name !== "neuralink");

function redact(text) {
  return String(text || "")
    .replace(/[0-9a-fA-F]{64}/g, "[id]")
    .replace(/kaspa(test)?:[a-z0-9]+/gi, "[address]")
    .replace(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g, "[ip]")
    .replace(/\b(?:[0-9a-fA-F]{0,4}:){2,}[0-9a-fA-F]{0,4}\b/g, "[ip]")
    .replace(/:\d{2,5}\b/g, ":[port]")
    .replace(/[A-Za-z]:\\Users\\[^\\\s]+/g, "[home]");
}

function log(line) {
  process.stdout.write(redact(line) + "\n");
}

function must(name) {
  const value = process.env[name];
  if (!value) throw new Error("missing " + name);
  return value;
}

function assertPublic(json) {
  const text = JSON.stringify(json);
  if (/[0-9a-fA-F]{64}/.test(text)) throw new Error("public summary still has a 64-hex id");
  if (/kaspa(test)?:/i.test(text)) throw new Error("public summary still has an address");
  if (/\b(?:\d{1,3}\.){3}\d{1,3}\b/.test(text)) throw new Error("public summary still has an ip");
  if (/\b(?:\d{1,3}\.){3}\d{1,3}:\d{2,5}\b/.test(text)) throw new Error("public summary still has a port");
  if (/[A-Za-z]:\\Users\\/.test(text)) throw new Error("public summary still has a home path");
}

function percentile(sorted, p) {
  if (!sorted.length) return null;
  const rank = Math.ceil((p / 100) * sorted.length);
  const index = Math.min(sorted.length - 1, Math.max(0, rank - 1));
  return sorted[index];
}

function stats(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return {
    n: sorted.length,
    p50: percentile(sorted, 50),
    p90: percentile(sorted, 90),
    p95: percentile(sorted, 95),
    p99: percentile(sorted, 99),
    max: sorted.length ? sorted[sorted.length - 1] : null,
  };
}

function freshKey(kaspa) {
  for (let attempt = 0; attempt < 8; attempt += 1) {
    try {
      return new kaspa.PrivateKey(randomBytes(32).toString("hex"));
    } catch {
      /* a few random scalars are not valid keys */
    }
  }
  throw new Error("could not draw a key");
}

function sig65(kaspa, tx, index, key) {
  const sigHex = kaspa.createInputSignature(tx, index, key, kaspa.SighashType.All);
  let sig = Buffer.from(String(sigHex).replace(/^0x/i, ""), "hex");
  if (sig.length === 66 && sig[0] === 65) sig = sig.subarray(1);
  if (sig.length === 64) sig = Buffer.concat([sig, Buffer.from([0])]);
  if (sig.length !== 65) throw new Error("signature is " + sig.length + " bytes");
  return sig;
}

function diskFree() {
  try {
    const target = process.platform === "win32" ? path.parse(REPO).root || "C:\\" : REPO;
    const st = statfsSync(target);
    return BigInt(st.bavail) * BigInt(st.bsize);
  } catch {
    if (process.platform === "win32") {
      const probe = spawnSync(
        "powershell",
        ["-NoProfile", "-Command", "[int64](Get-PSDrive -Name C).Free"],
        { encoding: "utf8" }
      );
      if (probe.status === 0) return BigInt(String(probe.stdout).trim());
    }
    throw new Error("disk check failed");
  }
}

function sealEncoder() {
  const manifest = path.join(REPO, "code", "kaspa-seal", "Cargo.toml");
  const binName = process.platform === "win32" ? "seal-file.exe" : "seal-file";
  const exe = path.join(REPO, "code", "kaspa-seal", "target", "debug", binName);
  if (!existsSync(exe)) {
    const built = spawnSync(
      "cargo",
      ["build", "--offline", "--bin", "seal-file", "--manifest-path", manifest],
      { encoding: "utf8" }
    );
    if (built.status !== 0) throw new Error("seal build failed: " + redact(built.stderr || built.stdout));
  }
  return exe;
}

function sealOf(exe, branch, kind, text) {
  const run = spawnSync(exe, [branch, kind], { input: Buffer.from(text, "utf8") });
  if (run.status !== 0) throw new Error("seal encoder failed: " + redact(run.stderr));
  const bytes = Buffer.from(run.stdout);
  if (bytes.length !== 81) throw new Error("seal is " + bytes.length + " bytes");
  if (bytes.subarray(0, 13).toString("utf8") !== "pow-rail/seal") throw new Error("seal magic mismatch");
  return bytes;
}

async function sdk() {
  const require = createRequire(must("KASPA_WS_FROM"));
  globalThis.WebSocket = require("websocket").w3cwebsocket;
  const kaspa = await import(pathToFileURL(must("KASPA_WASM")).href);
  kaspa.initConsolePanicHook?.();
  return kaspa;
}

async function connect(kaspa) {
  const rpc = new kaspa.RpcClient({
    url: must("TN14_RPC"),
    encoding: kaspa.Encoding.Borsh,
    networkId: NETWORK,
  });
  await rpc.connect();
  const info = await rpc.getServerInfo();
  const network = String(info.networkId || "");
  if (network.includes("mainnet") || !network.includes("testnet-14")) throw new Error("refusing a node that is not testnet-14");
  if (!info.isSynced || !info.hasUtxoIndex) throw new Error("node is not synced with a utxo index");
  log("node " + info.serverVersion + " network " + network + " synced " + info.isSynced + " utxoindex " + info.hasUtxoIndex);
  return { rpc, info };
}

async function feeSnapshot(rpc) {
  const quoted = await rpc.getFeeEstimate({});
  const estimate = quoted.estimate || quoted;
  return {
    prioritySompiPerGram: Number(estimate.priorityBucket.feerate),
    normalSompiPerGram: Number(estimate.normalBuckets[0].feerate),
    lowSompiPerGram: Number(estimate.lowBuckets[0].feerate),
  };
}

async function infoSnapshot(rpc) {
  const [server, dag, mem] = await Promise.all([
    rpc.getServerInfo(),
    rpc.getBlockDagInfo(),
    rpc.getInfo({}),
  ]);
  return {
    serverVersion: String(server.serverVersion),
    synced: Boolean(server.isSynced),
    virtualDaaScore: server.virtualDaaScore.toString(),
    blueScore: (await rpc.getSinkBlueScore()).blueScore.toString(),
    mempoolSize: mem.mempoolSize.toString(),
    sink: String(dag.sink),
    blockCount: dag.blockCount.toString(),
  };
}

function remember(row) {
  appendFileSync(PRIVATE_LOG, JSON.stringify(row) + "\n");
}

async function chainSince(rpc, startHash) {
  const response = await rpc.getVirtualChainFromBlock({
    startHash,
    includeAcceptedTransactionIds: true,
  });
  const removed = response.removedChainBlockHashes || [];
  const accepted = [];
  for (const row of response.acceptedTransactionIds || []) {
    accepted.push({
      block: String(row.acceptingBlockHash),
      ids: (row.acceptedTransactionIds || []).map((id) => String(id)),
    });
  }
  return { removed: removed.length, accepted };
}

async function classifyBlocks(rpc, blocks) {
  let coinbase = 0;
  let user = 0;
  let markerFailed = false;
  const seen = new Set();
  for (const block of blocks) {
    if (seen.has(block)) continue;
    seen.add(block);
    if (seen.size > 250) {
      markerFailed = true;
      break;
    }
    const response = await rpc.getBlock({ hash: block, includeTransactions: true });
    const txs = response.block?.transactions || [];
    let coinbaseHere = 0;
    for (const tx of txs) {
      const sub = String(tx.subnetworkId || "").toLowerCase().replace(/^0x/, "");
      const coin = sub.startsWith("01") || !tx.inputs || tx.inputs.length === 0;
      if (coin) {
        coinbase += 1;
        coinbaseHere += 1;
      } else user += 1;
    }
    if (coinbaseHere !== 1) markerFailed = true;
  }
  return { coinbase, user, blocksRead: seen.size, markerFailed };
}

function massFee(kaspa, tx, rate) {
  const mass = BigInt(kaspa.calculateTransactionMass(NETWORK, tx));
  return { mass, fee: mass * BigInt(rate) };
}

function signP2pk(kaspa, tx, key) {
  const sig = sig65(kaspa, tx, 0, key);
  tx.inputs[0].signatureScript = new kaspa.ScriptBuilder().addData(sig).drain();
}

function selfTx(kaspa, entry, address, payload, rate, key, lockTime) {
  let fee = 250_000n;
  let tx = null;
  let mass = 0n;
  for (let pass = 0; pass < 5; pass += 1) {
    const amount = BigInt(entry.amount) - fee;
    if (amount <= 1_000_000n) throw new Error("coin is too small for the fee");
    tx = kaspa.createTransaction([entry], [{ address, amount }], fee, payload, kaspa.ComputeCommit.fromSigOpCount(1), 0);
    if (lockTime != null) tx.lockTime = lockTime;
    tx.inputs[0].sequence = 0n;
    tx.inputs[0].sigOpCount = 1;
    tx.inputs[0].signatureScript = new kaspa.ScriptBuilder().addData(Buffer.alloc(65, 1)).drain();
    const next = massFee(kaspa, tx, rate);
    mass = next.mass;
    if (next.fee === fee) break;
    fee = next.fee;
  }
  if (lockTime != null) tx.lockTime = lockTime;
  tx.inputs[0].sequence = 0n;
  signP2pk(kaspa, tx, key);
  const finalMass = massFee(kaspa, tx, rate);
  if (finalMass.fee !== fee) {
    fee = finalMass.fee;
    const amount = BigInt(entry.amount) - fee;
    tx = kaspa.createTransaction([entry], [{ address, amount }], fee, payload, kaspa.ComputeCommit.fromSigOpCount(1), 0);
    if (lockTime != null) tx.lockTime = lockTime;
    tx.inputs[0].sequence = 0n;
    tx.inputs[0].sigOpCount = 1;
    signP2pk(kaspa, tx, key);
    mass = massFee(kaspa, tx, rate).mass;
  } else {
    mass = finalMass.mass;
  }
  return { tx, fee, mass };
}

function twoOut(kaspa, entry, changeAddress, destAddress, destAmount, payload, rate, key) {
  let fee = 300_000n;
  let tx = null;
  let mass = 0n;
  const build = (useFee, real) => {
    const change = BigInt(entry.amount) - destAmount - useFee;
    if (change <= 1_000_000n) throw new Error("coin is too small to split");
    const next = kaspa.createTransaction(
      [entry],
      [
        { address: destAddress, amount: destAmount },
        { address: changeAddress, amount: change },
      ],
      useFee,
      payload,
      kaspa.ComputeCommit.fromSigOpCount(1),
      0
    );
    next.inputs[0].sequence = 0n;
    next.inputs[0].sigOpCount = 1;
    if (real) signP2pk(kaspa, next, key);
    else next.inputs[0].signatureScript = new kaspa.ScriptBuilder().addData(Buffer.alloc(65, 1)).drain();
    return next;
  };
  for (let pass = 0; pass < 5; pass += 1) {
    tx = build(fee, false);
    const next = massFee(kaspa, tx, rate);
    mass = next.mass;
    if (next.fee === fee) break;
    fee = next.fee;
  }
  tx = build(fee, true);
  mass = massFee(kaspa, tx, rate).mass;
  return { tx, fee, mass };
}

function lockTx(kaspa, entry, address, redeem, key, lockTime) {
  const redeemBytes = Buffer.from(String(redeem).replace(/^0x/i, ""), "hex");
  let fee = 400_000n;
  let tx = null;
  const build = (useFee, real) => {
    const amount = BigInt(entry.amount) - useFee;
    if (amount <= 1_000_000n) throw new Error("lock-time coin is too small");
    const next = kaspa.createTransaction(
      [entry],
      [{ address, amount }],
      useFee,
      null,
      kaspa.ComputeCommit.fromSigOpCount(1),
      0
    );
    next.lockTime = lockTime;
    next.inputs[0].sequence = 0n;
    next.inputs[0].sigOpCount = 1;
    if (real) {
      const sig = sig65(kaspa, next, 0, key);
      next.inputs[0].signatureScript = new kaspa.ScriptBuilder().addData(sig).addData(redeemBytes).drain();
    } else {
      next.inputs[0].signatureScript = new kaspa.ScriptBuilder().addData(Buffer.alloc(65, 1)).addData(redeemBytes).drain();
    }
    return next;
  };
  for (let pass = 0; pass < 5; pass += 1) {
    tx = build(fee, false);
    const next = massFee(kaspa, tx, FLOOR_RATE);
    if (next.fee === fee) break;
    fee = next.fee;
  }
  tx = build(fee, true);
  const mass = massFee(kaspa, tx, FLOOR_RATE).mass;
  if (mass * BigInt(FLOOR_RATE) > fee) {
    fee = mass * BigInt(FLOOR_RATE);
    tx = build(fee, true);
  }
  return { tx, fee, mass: massFee(kaspa, tx, FLOOR_RATE).mass };
}

async function submitRaw(rpc, tx) {
  const started = Date.now();
  try {
    const response = await rpc.submitTransaction({ transaction: tx });
    return { ok: true, id: String(response.transactionId), ms: Date.now() - started };
  } catch (err) {
    const message = redact(err && err.message ? err.message : err);
    return { ok: false, ms: Date.now() - started, message };
  }
}

async function waitSeen(rpc, startHash, wanted, timeoutMs) {
  const pending = new Set(wanted.keys());
  const seen = new Map();
  let removed = 0;
  let last = [];
  const started = Date.now();
  while (pending.size && Date.now() - started < timeoutMs) {
    try {
      const chain = await chainSince(rpc, startHash);
      removed += chain.removed;
      last = chain.accepted;
      for (const row of chain.accepted) {
        for (const id of row.ids) {
          if (!pending.has(id)) continue;
          pending.delete(id);
          seen.set(id, { at: Date.now(), block: row.block });
        }
      }
    } catch (err) {
      log("chain poll: " + redact(err && err.message ? err.message : err));
    }
    if (pending.size) await new Promise((resolve) => setTimeout(resolve, 300));
  }
  return { seen, removed, accepted: last, missing: pending.size };
}

async function daaFor(rpc, blocks) {
  const out = new Map();
  for (const hash of new Set(blocks)) {
    try {
      const response = await rpc.getBlock({ hash, includeTransactions: false });
      const score = response.block?.header?.daaScore;
      if (score != null) out.set(hash, BigInt(score));
    } catch {
      /* one missing header stays a gap in the DAA column */
    }
  }
  return out;
}

function biggest(entries) {
  return [...entries].sort((a, b) => (BigInt(a.amount) > BigInt(b.amount) ? -1 : 1))[0];
}

async function waitEntry(rpc, address, avoid, timeoutMs) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    const listed = await rpc.getUtxosByAddresses([address]);
    const entries = (listed.entries || []).filter((entry) => String(entry.outpoint.transactionId) !== avoid);
    if (entries.length) return biggest(entries);
    await new Promise((resolve) => setTimeout(resolve, 300));
  }
  return null;
}

function jobs() {
  const list = [];
  for (const [label, branch, kind, count, text] of SEALS) {
    for (let index = 0; index < count; index += 1) {
      list.push({ label, branch, kind, text: text + "\nitem " + (index + 1) + "\n" });
    }
  }
  return list;
}

async function main() {
  mkdirSync(PRIVATE_DIR, { recursive: true });
  const free = diskFree();
  if (free < DISK_FLOOR) throw new Error("disk headroom is below the floor");
  log("disk headroom ok");

  const kaspa = await sdk();
  const { rpc } = await connect(kaspa);
  const summary = {
    network: NETWORK,
    runner: "grok-build",
    os: "windows",
    evidence: "single-node",
    dualNodeVerified: false,
    startedAt: new Date().toISOString(),
    serverVersion: null,
    diskFloorOk: true,
    seals: {},
    sealWindows: [],
    payments: {},
    ksdSimulated: {},
    p2sh: {},
    canaries: {},
    cltv: {},
    witness: {},
    stability: {},
    rule21: [],
    notes: [
      "Kaspa Dollar was not minted. ksdSimulated payments are native tKAS.",
      "vProgs were not called.",
      "Neuralink recordings, vehicle traces, inspection images, and prompts were not broadcast.",
      "This count is one desktop node. It is not the multi-host tn-master campaign.",
    ],
  };
  for (const [label] of SEALS) {
    summary.seals[label] = { submitted: 0, accepted: 0, mined: 0, rejected: 0, feeSompi: "0", mass: "0" };
  }

  try {
    const before = await infoSnapshot(rpc);
    summary.serverVersion = before.serverVersion;
    summary.virtualDaaStart = before.virtualDaaScore;
    summary.feeEstimateBefore = await feeSnapshot(rpc);
    log("virtualDaa " + before.virtualDaaScore + " mempool " + before.mempoolSize);

    const ambientStart = Date.now();
    const ambientChain = await chainSince(rpc, before.sink);
    await new Promise((resolve) => setTimeout(resolve, 3000));
    const ambientEnd = await chainSince(rpc, before.sink);
    const ambientIds = ambientEnd.accepted.reduce((sum, row) => sum + row.ids.length, 0);
    summary.ambientProbe = {
      seconds: 3,
      acceptedIds: ambientIds,
      acceptedIdsPerSecond: Number((ambientIds / 3).toFixed(2)),
      removedChainBlocks: ambientChain.removed + ambientEnd.removed,
    };
    log("ambient accepted ids in 3s: " + ambientIds);

    if (process.env.ONLY_PROBE === "1") {
      summary.probeOnly = true;
      return summary;
    }

    const encoder = sealEncoder();
    const treasury = freshKey(kaspa);
    const workers = Array.from({ length: SEAL_WORKERS }, () => freshKey(kaspa));
    const payees = Array.from({ length: PAY_LABELS.length }, () => freshKey(kaspa));
    const canaryKeys = Array.from({ length: CANARY_EACH * 3 }, () => freshKey(kaspa));
    const cltvKey = freshKey(kaspa);
    const addresses = new Set();
    const track = (key) => {
      const address = String(key.toAddress(NETWORK));
      if (addresses.has(address)) throw new Error("worker address overlap");
      addresses.add(address);
      return address;
    };
    const treasuryAddress = track(treasury);
    const workerAddresses = workers.map(track);
    const payeeAddresses = payees.map(track);
    const canaryAddresses = canaryKeys.map(track);

    if (process.env.FUND_MODULE) {
      const fund = await import(pathToFileURL(process.env.FUND_MODULE).href);
      const paid = await fund.payTn10(treasuryAddress, BigInt(must("FUND_SOMPI")));
      if (!paid || !paid.ok) throw new Error("funding failed");
      log("treasury funded");
    }
    let treasuryEntry = await waitEntry(rpc, treasuryAddress, "", 45000);
    if (!treasuryEntry) throw new Error("treasury coin did not appear");

    const p2shRedeems = [];
    const p2shAddresses = [];
    for (let index = 0; index < P2SH_COUNT; index += 1) {
      const id = Buffer.alloc(2);
      id.writeUInt16BE(index + 1);
      const builder = new kaspa.ScriptBuilder();
      builder.addData(id);
      builder.addOp(kaspa.Opcodes.OpDrop);
      builder.addOp(kaspa.Opcodes.OpTrue);
      const redeem = builder.drain();
      const spk = kaspa.payToScriptHashScript(redeem);
      const address = String(kaspa.addressFromScriptPublicKey(spk, NETWORK));
      if (addresses.has(address)) throw new Error("p2sh address overlap");
      addresses.add(address);
      p2shRedeems.push(redeem);
      p2shAddresses.push(address);
    }

    const serverNow = await rpc.getServerInfo();
    const lockAt = BigInt(serverNow.virtualDaaScore) + 120n;
    const cltvRedeemBuilder = new kaspa.ScriptBuilder();
    cltvRedeemBuilder.addLockTime(lockAt);
    cltvRedeemBuilder.addOp(kaspa.Opcodes.OpCheckLockTimeVerify);
    const cltvPub = Buffer.from(
      String(cltvKey.toPublicKey().toXOnlyPublicKey()).replace(/^0x/i, ""),
      "hex"
    );
    cltvRedeemBuilder.addData(cltvPub);
    cltvRedeemBuilder.addOp(kaspa.Opcodes.OpCheckSig);
    const cltvRedeem = cltvRedeemBuilder.drain();
    const cltvSpk = kaspa.payToScriptHashScript(cltvRedeem);
    const cltvAddress = String(kaspa.addressFromScriptPublicKey(cltvSpk, NETWORK));
    if (addresses.has(cltvAddress)) throw new Error("cltv address overlap");
    addresses.add(cltvAddress);
    summary.isolatedAddresses = addresses.size;

    const outputs = [];
    for (const address of [...workerAddresses, ...p2shAddresses, ...canaryAddresses, cltvAddress]) {
      outputs.push({ address, amount: COIN });
    }
    const split = await kaspa.createTransactions({
      entries: [treasuryEntry],
      outputs,
      changeAddress: treasuryAddress,
      priorityFee: 0n,
      feeRate: FLOOR_RATE,
      networkId: NETWORK,
    });
    const splitIds = [];
    for (const pending of split.transactions) {
      pending.sign([treasury]);
      const id = String(await pending.submit(rpc));
      splitIds.push(id);
      remember({ kind: "split", id });
    }
    log("split submitted " + splitIds.length);
    summary.splitTransactions = splitIds.length;

    const workerEntries = [];
    for (let index = 0; index < workers.length; index += 1) {
      const entry = await waitEntry(rpc, workerAddresses[index], "", 60000);
      if (!entry) throw new Error("a worker coin did not appear");
      workerEntries.push(entry);
    }
    log("worker coins visible " + workerEntries.length);

    const sealList = jobs();
    const sealPrivate = [];
    let cursor = 0;
    let wave = 0;
    while (cursor < sealList.length) {
      wave += 1;
      const dag = await rpc.getBlockDagInfo();
      const startHash = String(dag.sink);
      const startDaa = BigInt((await rpc.getServerInfo()).virtualDaaScore);
      const batch = [];
      const wanted = new Map();
      while (cursor < sealList.length && batch.length < workerEntries.length) {
        const job = sealList[cursor];
        const slot = batch.length;
        const entry = workerEntries[slot];
        const payload = sealOf(encoder, job.branch, job.kind, job.text);
        const built = selfTx(kaspa, entry, workerAddresses[slot], payload, FLOOR_RATE, workers[slot], null);
        const submitted = await submitRaw(rpc, built.tx);
        summary.seals[job.label].submitted += 1;
        summary.seals[job.label].feeSompi = (BigInt(summary.seals[job.label].feeSompi) + built.fee).toString();
        summary.seals[job.label].mass = (BigInt(summary.seals[job.label].mass) + built.mass).toString();
        if (!submitted.ok) {
          summary.seals[job.label].rejected += 1;
          log("seal reject " + job.label + " " + submitted.message);
        } else {
          summary.seals[job.label].accepted += 1;
          wanted.set(submitted.id, { label: job.label, submitMs: Date.now(), daa: startDaa, slot });
          remember({ kind: "seal", label: job.label, id: submitted.id, fee: built.fee.toString(), mass: built.mass.toString() });
          sealPrivate.push({ id: submitted.id, label: job.label });
        }
        batch.push(slot);
        cursor += 1;
      }
      const waited = await waitSeen(rpc, startHash, wanted, 90000);
      const daa = await daaFor(rpc, [...waited.seen.values()].map((row) => row.block));
      for (const [id, meta] of wanted) {
        const hit = waited.seen.get(id);
        if (!hit) continue;
        summary.seals[meta.label].mined += 1;
        const confirmDaa = daa.get(hit.block);
        const stored = sealPrivate.find((row) => row.id === id);
        stored.confirmMs = hit.at - meta.submitMs;
        stored.block = hit.block;
        stored.daaDelta = confirmDaa == null ? null : Number(confirmDaa - meta.daa);
      }
      if (waited.missing) {
        summary.rule21.push("seal wave " + wave + " left " + waited.missing + " submitted ids unseen on this node");
      }
      const waveChain = await chainSince(rpc, startHash);
      let waveIds = 0;
      for (const row of waveChain.accepted) waveIds += row.ids.length;
      summary.sealWindows.push({
        acceptedIdsIncludingCoinbase: waveIds,
        ownFleetSeen: waited.seen.size,
        missing: waited.missing,
        removedChainBlocks: waveChain.removed,
      });
      log("seal wave " + wave + " mined-in-set " + waited.seen.size + " missing " + waited.missing + " accepted-ids " + waveIds);
      for (let slot = 0; slot < batch.length; slot += 1) {
        const spent = String(workerEntries[slot].outpoint.transactionId);
        const next = await waitEntry(rpc, workerAddresses[slot], spent, 60000);
        if (next) workerEntries[slot] = next;
      }
    }

    const sealLatency = [];
    const sealDaa = [];
    for (const row of sealPrivate) {
      if (row.confirmMs != null) sealLatency.push(row.confirmMs);
      if (row.daaDelta != null) sealDaa.push(row.daaDelta);
    }
    summary.sealLatencyMs = stats(sealLatency);
    summary.sealDaaDelta = stats(sealDaa);

    async function payWave(tag, payloadFor) {
      const dag = await rpc.getBlockDagInfo();
      const startHash = String(dag.sink);
      const startDaa = BigInt((await rpc.getServerInfo()).virtualDaaScore);
      const wanted = new Map();
      const rows = {};
      for (let index = 0; index < PAY_LABELS.length; index += 1) {
        const label = PAY_LABELS[index];
        const entry = workerEntries[index];
        if (!entry) throw new Error("no coin for " + tag);
        const payload = payloadFor(label, index);
        const built = twoOut(
          kaspa,
          entry,
          workerAddresses[index],
          payeeAddresses[index],
          4n * SOMPI,
          payload,
          FLOOR_RATE,
          workers[index]
        );
        const submitted = await submitRaw(rpc, built.tx);
        rows[label] = {
          submitted: 1,
          accepted: submitted.ok ? 1 : 0,
          mined: 0,
          rejected: submitted.ok ? 0 : 1,
          feeSompi: built.fee.toString(),
          mass: built.mass.toString(),
          sompiPerGram: built.mass === 0n ? null : Number(built.fee / built.mass),
        };
        if (!submitted.ok) log(tag + " reject " + label + " " + submitted.message);
        else {
          wanted.set(submitted.id, { label, submitMs: Date.now(), daa: startDaa });
          remember({ kind: tag, label, id: submitted.id, fee: built.fee.toString(), mass: built.mass.toString() });
        }
      }
      const waited = await waitSeen(rpc, startHash, wanted, 90000);
      const daa = await daaFor(rpc, [...waited.seen.values()].map((row) => row.block));
      const latency = [];
      const deltas = [];
      for (const [id, meta] of wanted) {
        const hit = waited.seen.get(id);
        if (!hit) continue;
        rows[meta.label].mined = 1;
        latency.push(hit.at - meta.submitMs);
        const confirmDaa = daa.get(hit.block);
        if (confirmDaa != null) deltas.push(Number(confirmDaa - meta.daa));
      }
      if (waited.missing) summary.rule21.push(tag + " left " + waited.missing + " ids unseen on this node");
      for (let index = 0; index < PAY_LABELS.length; index += 1) {
        const spent = String(workerEntries[index].outpoint.transactionId);
        workerEntries[index] = await waitEntry(rpc, workerAddresses[index], spent, 60000);
      }
      return { rows, latencyMs: stats(latency), daaDelta: stats(deltas) };
    }

    const nativePay = await payWave("payment", () => undefined);
    summary.payments = nativePay;
    summary.payments.neuralink = { submitted: 0, reason: "no medical or neural payment was built" };
    log("native payments mined");

    const ksdText = "Kaspa Dollar is a draft. This output is native tKAS. Nothing was minted.";
    const ksdPay = await payWave("ksd-sim", (label) => {
      const branch = SEALS.find((row) => row[0] === label)[1];
      return sealOf(encoder, branch, "receipt", label + "\n" + ksdText);
    });
    summary.ksdSimulated = ksdPay;
    summary.ksdSimulated.unit = "native-tKAS";
    summary.ksdSimulated.minted = false;
    summary.ksdSimulated.neuralink = { submitted: 0, reason: "no draft-unit payment was built for that branch" };
    log("draft-unit simulated payments mined");

    const p2shEntries = [];
    for (let index = 0; index < p2shAddresses.length; index += 1) {
      const entry = await waitEntry(rpc, p2shAddresses[index], "", 60000);
      if (!entry) throw new Error("a script coin did not appear");
      p2shEntries.push(entry);
    }
    const canaryEntries = [];
    for (let index = 0; index < canaryAddresses.length; index += 1) {
      const entry = await waitEntry(rpc, canaryAddresses[index], "", 60000);
      if (!entry) throw new Error("a canary coin did not appear");
      canaryEntries.push(entry);
    }

    const mixDag = await rpc.getBlockDagInfo();
    const mixStart = String(mixDag.sink);
    const mixDaa = BigInt((await rpc.getServerInfo()).virtualDaaScore);
    const mixWanted = new Map();
    const mixStarted = Date.now();
    let p2shAccepted = 0;
    let p2shRejected = 0;
    let p2shFee = 0n;
    let p2shMass = 0n;
    for (let index = 0; index < p2shEntries.length; index += 1) {
      const entry = p2shEntries[index];
      const redeem = Buffer.from(p2shRedeems[index], "hex");
      let fee = 200_000n;
      let tx = null;
      for (let pass = 0; pass < 4; pass += 1) {
        const amount = BigInt(entry.amount) - fee;
        tx = kaspa.createTransaction([entry], [{ address: p2shAddresses[index], amount }], fee, null, kaspa.ComputeCommit.fromSigOpCount(0), 0);
        tx.inputs[0].signatureScript = new kaspa.ScriptBuilder().addData(redeem).drain();
        const next = massFee(kaspa, tx, FLOOR_RATE);
        if (next.fee === fee) break;
        fee = next.fee;
      }
      const submitted = await submitRaw(rpc, tx);
      const mass = massFee(kaspa, tx, FLOOR_RATE).mass;
      p2shFee += fee;
      p2shMass += mass;
      if (!submitted.ok) {
        p2shRejected += 1;
        log("p2sh reject " + submitted.message);
      } else {
        p2shAccepted += 1;
        mixWanted.set(submitted.id, { kind: "p2sh", submitMs: Date.now(), daa: mixDaa });
        remember({ kind: "p2sh", id: submitted.id, fee: fee.toString(), mass: mass.toString() });
      }
    }
    const canaryTiers = [100, 500, 2500];
    const canaryPrivate = [];
    for (let index = 0; index < canaryEntries.length; index += 1) {
      const rate = canaryTiers[Math.floor(index / CANARY_EACH)];
      const built = selfTx(kaspa, canaryEntries[index], canaryAddresses[index], null, rate, canaryKeys[index], null);
      const submitted = await submitRaw(rpc, built.tx);
      if (!submitted.ok) log("canary reject " + submitted.message);
      else {
        mixWanted.set(submitted.id, { kind: "canary", rate, submitMs: Date.now(), daa: mixDaa });
        canaryPrivate.push({ id: submitted.id, rate });
        remember({ kind: "canary", rate, id: submitted.id, fee: built.fee.toString(), mass: built.mass.toString() });
      }
    }
    const mixWait = await waitSeen(rpc, mixStart, mixWanted, 120000);
    const mixDaaMap = await daaFor(rpc, [...mixWait.seen.values()].map((row) => row.block));
    let p2shMined = 0;
    const canaryLatency = { 100: [], 500: [], 2500: [] };
    const canaryDaa = { 100: [], 500: [], 2500: [] };
    for (const [id, meta] of mixWanted) {
      const hit = mixWait.seen.get(id);
      if (!hit) continue;
      if (meta.kind === "p2sh") p2shMined += 1;
      if (meta.kind === "canary") {
        canaryLatency[meta.rate].push(hit.at - meta.submitMs);
        const score = mixDaaMap.get(hit.block);
        if (score != null) canaryDaa[meta.rate].push(Number(score - meta.daa));
      }
    }
    const mixSeconds = (Date.now() - mixStarted) / 1000;
    summary.p2sh = {
      shape: "OP_DATA_2 id OP_DROP OP_TRUE",
      submitted: P2SH_COUNT,
      accepted: p2shAccepted,
      rejected: p2shRejected,
      mined: p2shMined,
      feeSompi: p2shFee.toString(),
      mass: p2shMass.toString(),
      sompiPerGram: p2shMass === 0n ? null : Number(p2shFee / p2shMass),
    };
    summary.canaries = {};
    for (const rate of canaryTiers) {
      summary.canaries[String(rate)] = {
        submitted: CANARY_EACH,
        mined: canaryLatency[rate].length,
        latencyMs: stats(canaryLatency[rate]),
        daaDelta: stats(canaryDaa[rate]),
      };
    }
    summary.mix = {
      submitToLastPollSeconds: Number(mixSeconds.toFixed(3)),
      minedInSet: mixWait.seen.size,
      missing: mixWait.missing,
      ownFleetPerSecond: Number((mixWait.seen.size / mixSeconds).toFixed(3)),
    };
    if (mixWait.missing) summary.rule21.push("mix window left " + mixWait.missing + " ids unseen on this node");
    log("mix mined " + mixWait.seen.size + " missing " + mixWait.missing);

    const counted = await chainSince(rpc, mixStart);
    const idTotal = counted.accepted.reduce((sum, row) => sum + row.ids.length, 0);
    const ownIds = new Set(mixWanted.keys());
    let ownMined = 0;
    for (const row of counted.accepted) {
      for (const id of row.ids) if (ownIds.has(id)) ownMined += 1;
    }
    let external = { method: "unsplit", acceptedIds: idTotal, ownFleet: ownMined };
    if (idTotal <= 30000 && counted.accepted.length <= 250) {
      const classes = await classifyBlocks(rpc, counted.accepted.map((row) => row.block));
      external = {
        method: classes.markerFailed ? "marker-failed" : "block-bodies",
        acceptedIds: idTotal,
        ownFleet: ownMined,
        coinbase: classes.coinbase,
        user: classes.user,
        externalUser: Math.max(0, classes.user - ownMined),
        blocksRead: classes.blocksRead,
        markerFailed: classes.markerFailed,
      };
      if (classes.markerFailed) summary.rule21.push("coinbase marker was not exactly one per sampled block");
    } else {
      summary.rule21.push("mix window was too large to pull block bodies; external user txs were not split from coinbase");
    }
    summary.mix.evidenceA = external;
    summary.mix.removedChainBlocks = counted.removed;

    const cltvEntry = await waitEntry(rpc, cltvAddress, "", 60000);
    summary.cltv = { lockDaaDelta: 120, early: null, after: null };
    if (!cltvEntry) {
      summary.cltv.error = "coin missing";
      summary.rule21.push("lock-time coin did not appear");
    } else {
      const early = lockTx(kaspa, cltvEntry, cltvAddress, cltvRedeem, cltvKey, 0n);
      const earlySubmit = await submitRaw(rpc, early.tx);
      summary.cltv.early = {
        accepted: earlySubmit.ok,
        message: earlySubmit.ok ? "accepted before the lock, which is a failure of the test" : earlySubmit.message,
      };
      if (earlySubmit.ok) {
        summary.rule21.push("lock-time spend with lockTime 0 was accepted");
      } else {
        let now = BigInt((await rpc.getServerInfo()).virtualDaaScore);
        const waitStarted = Date.now();
        // Kaspa finality requires tx.lockTime < virtualDaaScore (strict inequality).
        while (now <= lockAt + 2n && Date.now() - waitStarted < 60000) {
          await new Promise((resolve) => setTimeout(resolve, 400));
          now = BigInt((await rpc.getServerInfo()).virtualDaaScore);
        }
        summary.cltv.waitedMs = Date.now() - waitStarted;
        summary.cltv.reachedLock = now > lockAt;
        if (now < lockAt) {
          summary.rule21.push("virtual DAA did not reach the lock within 60s");
        } else {
          const fresh = await waitEntry(rpc, cltvAddress, "", 15000);
          const beforeSpend = await rpc.getBlockDagInfo();
          const opened = lockTx(kaspa, fresh, cltvAddress, cltvRedeem, cltvKey, lockAt);
          const openedSubmit = await submitRaw(rpc, opened.tx);
          summary.cltv.after = {
            accepted: openedSubmit.ok,
            message: openedSubmit.ok ? "accepted" : openedSubmit.message,
            feeSompi: opened.fee.toString(),
            mass: opened.mass.toString(),
          };
          if (!openedSubmit.ok) summary.rule21.push("lock-time spend after the lock was rejected");
          else {
            remember({ kind: "cltv", id: openedSubmit.id });
            const seen = await waitSeen(rpc, String(beforeSpend.sink), new Map([[openedSubmit.id, {}]]), 60000);
            summary.cltv.mined = seen.seen.has(openedSubmit.id);
            if (!summary.cltv.mined) summary.rule21.push("lock-time spend was accepted and not seen in the virtual chain");
          }
        }
      }
    }
    log("lock-time early accepted " + Boolean(summary.cltv.early && summary.cltv.early.accepted));

    let witnessOk = 0;
    let witnessTried = 0;
    for (const row of sealPrivate) {
      if (witnessTried >= 5) break;
      if (row.confirmMs == null || !row.block) continue;
      witnessTried += 1;
      try {
        const response = await rpc.getTransactionsByAcceptingBlock({
          acceptingBlock: { hash: row.block },
          transactionIds: [row.id],
        });
        const match = (response.transactions || [])[0];
        const payload = match ? Buffer.from(String(match.payload || "").replace(/^0x/i, ""), "hex") : Buffer.alloc(0);
        if (payload.length === 81 && payload.subarray(0, 13).toString("utf8") === "pow-rail/seal") witnessOk += 1;
      } catch (err) {
        const message = redact(err && err.message ? err.message : err);
        if (/toodeep|prun/i.test(message)) summary.witness.pruned = true;
      }
    }
    summary.witness = { tried: witnessTried, payload81MagicOk: witnessOk, pruned: Boolean(summary.witness.pruned) };

    const after = await infoSnapshot(rpc);
    // Wait briefly so after.sink is merged by subsequent virtual-chain blocks before querying its color.
    await new Promise((resolve) => setTimeout(resolve, 3000));
    let sinkBlue = null;
    try {
      sinkBlue = Boolean((await rpc.getCurrentBlockColor({ hash: after.sink })).blue);
    } catch (err) {
      summary.rule21.push("sink color read failed: " + redact(err && err.message ? err.message : err));
    }
    summary.stability = {
      syncedAfter: after.synced,
      serverVersionAfter: after.serverVersion,
      virtualDaaEnd: after.virtualDaaScore,
      blueScoreEnd: after.blueScore,
      mempoolSizeAfter: after.mempoolSize,
      sinkBlue,
      crashes: 0,
    };
    summary.feeEstimateAfter = await feeSnapshot(rpc);
    if (!after.synced) summary.rule21.push("node reported not synced after the run");
    if (sinkBlue === false) summary.rule21.push("sink color was not blue");
    if (after.serverVersion !== before.serverVersion) summary.rule21.push("server version changed during the run");

    let sealMined = 0;
    let sealSubmitted = 0;
    for (const row of Object.values(summary.seals)) {
      sealMined += row.mined;
      sealSubmitted += row.submitted;
    }
    summary.totals = { sealSubmitted, sealMined };
    log("seals mined " + sealMined + " of " + sealSubmitted);
    return summary;
  } catch (err) {
    summary.failed = true;
    summary.message = redact(err && err.message ? err.message : err);
    summary.rule21.push("runner failed");
    log("FAILED " + summary.message);
    return summary;
  } finally {
    await rpc.disconnect().catch(() => undefined);
  }
}

const summary = await main().catch((err) => {
  log("FAILED " + redact(err && err.stack ? err.stack : err));
  return { failed: true, message: redact(err && err.message ? err.message : err), rule21: ["runner failed"] };
});
summary.finishedAt = new Date().toISOString();
assertPublic(summary);
writeFileSync(must("SUMMARY_OUT"), JSON.stringify(summary, null, 2));
log("summary written");
process.exit(summary.failed ? 1 : 0);
