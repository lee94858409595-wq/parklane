// Step 2 (optional, IRREVERSIBLE) — lock the issuer so NO MORE tokens can ever be minted.
// Run:  CONFIRM=LOCK npm run lock
// After this the issuer key can never sign again. Supply becomes permanently fixed.
require("dotenv").config();
const { Keypair, Horizon, Operation, TransactionBuilder, Networks, BASE_FEE } = require("@stellar/stellar-sdk");

const isPublic = (process.env.NETWORK || "testnet").toLowerCase() === "public";
const server = new Horizon.Server(isPublic ? "https://horizon.stellar.org" : "https://horizon-testnet.stellar.org");
const passphrase = isPublic ? Networks.PUBLIC : Networks.TESTNET;

(async () => {
  if (process.env.CONFIRM !== "LOCK") {
    console.log("This is IRREVERSIBLE. It permanently disables the issuer key and fixes supply.");
    console.log("Re-run with:  CONFIRM=LOCK npm run lock");
    process.exit(0);
  }
  const issuer = Keypair.fromSecret(process.env.ISSUER_SECRET);
  const account = await server.loadAccount(issuer.publicKey());
  const tx = new TransactionBuilder(account, { fee: BASE_FEE, networkPassphrase: passphrase })
    .addOperation(Operation.setOptions({ masterWeight: 0, lowThreshold: 1, medThreshold: 1, highThreshold: 1 }))
    .setTimeout(120).build();
  tx.sign(issuer);
  const res = await server.submitTransaction(tx);
  console.log("✓ Issuer locked. Supply is now permanently fixed.", res.hash.slice(0, 10) + "…");
})().catch((e) => { console.error("Failed:", e?.response?.data?.extras?.result_codes || e.message || e); process.exit(1); });
