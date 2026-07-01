// Step 1 — issue the asset.
// Run:  npm run issue
// Does: (testnet) auto-fund -> distributor trustline -> issuer pays supply -> set issuer home_domain.
require("dotenv").config();
const {
  Keypair, Horizon, Asset, Operation, TransactionBuilder, Networks, BASE_FEE,
} = require("@stellar/stellar-sdk");

const NETWORK = (process.env.NETWORK || "testnet").toLowerCase();
const isPublic = NETWORK === "public";
const horizonUrl = isPublic ? "https://horizon.stellar.org" : "https://horizon-testnet.stellar.org";
const passphrase = isPublic ? Networks.PUBLIC : Networks.TESTNET;

const ASSET_CODE = process.env.ASSET_CODE || "PARKLANE";
const SUPPLY = process.env.TOTAL_SUPPLY || "1000000";
const HOME_DOMAIN = process.env.HOME_DOMAIN || "";

const server = new Horizon.Server(horizonUrl);
const issuer = Keypair.fromSecret(req("ISSUER_SECRET"));
const distributor = Keypair.fromSecret(req("DISTRIBUTOR_SECRET"));
const asset = new Asset(ASSET_CODE, issuer.publicKey());

function req(name) {
  const v = process.env[name];
  if (!v) { console.error(`Missing ${name} in .env`); process.exit(1); }
  return v;
}

async function fundIfTestnet(pub) {
  if (isPublic) return;
  try { await server.loadAccount(pub); return; } catch (_) {}
  console.log("  friendbot funding", pub.slice(0, 6) + "…");
  const r = await fetch(`https://friendbot.stellar.org/?addr=${pub}`);
  if (!r.ok) throw new Error("friendbot failed for " + pub);
}

async function submit(label, sourcePub, signer, buildOps) {
  const account = await server.loadAccount(sourcePub);
  const txb = new TransactionBuilder(account, { fee: BASE_FEE, networkPassphrase: passphrase });
  buildOps(txb);
  const tx = txb.setTimeout(120).build();
  tx.sign(signer);
  const res = await server.submitTransaction(tx);
  console.log(`  ✓ ${label}  (${res.hash.slice(0, 10)}…)`);
}

(async () => {
  console.log(`\nNetwork: ${NETWORK.toUpperCase()}  |  Asset: ${ASSET_CODE}  |  Supply: ${SUPPLY}\n`);
  if (isPublic) console.log("⚠ MAINNET — real funds. Make sure both accounts are funded with XLM.\n");

  await fundIfTestnet(issuer.publicKey());
  await fundIfTestnet(distributor.publicKey());

  await submit("distributor trustline", distributor.publicKey(), distributor, (t) =>
    t.addOperation(Operation.changeTrust({ asset, limit: SUPPLY })));

  await submit("issued supply to distributor", issuer.publicKey(), issuer, (t) =>
    t.addOperation(Operation.payment({ destination: distributor.publicKey(), asset, amount: SUPPLY })));

  if (HOME_DOMAIN) {
    await submit(`set issuer home_domain ${HOME_DOMAIN}`, issuer.publicKey(), issuer, (t) =>
      t.addOperation(Operation.setOptions({ homeDomain: HOME_DOMAIN })));
  }

  console.log("\nDone. ✅");
  console.log("Asset:", `${ASSET_CODE}:${issuer.publicKey()}`);
  console.log("View :", isPublic
    ? `https://stellar.expert/explorer/public/asset/${ASSET_CODE}-${issuer.publicKey()}`
    : `https://stellar.expert/explorer/testnet/asset/${ASSET_CODE}-${issuer.publicKey()}`);
  console.log("\nWhen you're 100% happy, run `npm run lock` to permanently fix the supply.");
})().catch((e) => { console.error("\nFailed:", e?.response?.data?.extras?.result_codes || e.message || e); process.exit(1); });
