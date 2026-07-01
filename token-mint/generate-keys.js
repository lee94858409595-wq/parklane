// Step 0 — generate fresh issuer + distributor keypairs.
// Run:  npm run keys
// SAVE the secret keys in a password manager. They are shown ONCE.
const { Keypair } = require("@stellar/stellar-sdk");

const issuer = Keypair.random();
const distributor = Keypair.random();

console.log("\n=== SAVE THESE SECURELY — secrets are never recoverable ===\n");
console.log("ISSUER_PUBLIC      :", issuer.publicKey());
console.log("ISSUER_SECRET      :", issuer.secret());
console.log("DISTRIBUTOR_PUBLIC :", distributor.publicKey());
console.log("DISTRIBUTOR_SECRET :", distributor.secret());
console.log("\nNext:");
console.log("1) Put both SECRET keys into your .env (ISSUER_SECRET, DISTRIBUTOR_SECRET).");
console.log("2) Put the ISSUER_PUBLIC into your stellar.toml (ACCOUNTS + CURRENCIES.issuer).");
console.log("3) On mainnet: fund BOTH public keys with a little XLM (issuer ~2, distributor ~3).");
