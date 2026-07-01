# PARKLANE — Stellar token minting toolkit

Issue the PARKLANE asset on Stellar. **Do testnet first.**

## Prerequisites
- Node 18+ (has global fetch)
- `npm install`

## Steps

```bash
npm install
cp .env.example .env

# 0) Generate keys (save the SECRETS in a password manager)
npm run keys
#    -> paste both SECRET keys into .env
#    -> paste the ISSUER PUBLIC key into your stellar.toml (ACCOUNTS + CURRENCIES.issuer)

# 1) Issue on TESTNET (NETWORK=testnet in .env). Auto-funds via friendbot.
npm run issue
#    -> open the printed stellar.expert link and confirm the asset + supply look right

# 2) (optional) Permanently fix the supply
CONFIRM=LOCK npm run lock
```

### Go to mainnet
1. In `.env` set `NETWORK=public`.
2. Fund BOTH public keys with real XLM (issuer ~2 XLM, distributor ~3 XLM to cover base reserves + the trustline).
3. Make sure `https://parklanetoken.io/.well-known/stellar.toml` is live with the **real** issuer key filled in (HTTPS + `Access-Control-Allow-Origin: *`).
4. `npm run issue`  →  verify on stellar.expert  →  `CONFIRM=LOCK npm run lock`.

Now wallets that see `PARKLANE` follow the issuer's `home_domain` → read your `stellar.toml` → show your name, logo, and verified metadata.

## No-code alternative
You can do all of this in the **Stellar Lab** GUI (lab.stellar.org): create accounts, fund on testnet, then build `Change Trust` → `Payment` → `Set Options` transactions by hand. Same operations, no scripts.

## Safety
- Secret keys = funds. Never commit `.env`, never share secrets, back them up offline.
- Locking the issuer is irreversible.
- Issuing a token others can buy may be regulated where you operate — consider legal advice, and keep marketing accurate (no implied affiliation or real-world asset backing).
