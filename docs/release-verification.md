# Local release verification (no GitHub Actions)

## Requirements
Node.js 20+, npm, and a browser supported by Playwright. This repository does not configure GitHub Actions.

## Commands
```bash
npm install
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

## Manual injected-wallet checklist
- Open http://localhost:3000 in a browser with a test-only injected wallet.
- Connect a disposable test wallet; confirm shortened address and native balance.
- Switch between Base Sepolia and Ethereum Mainnet; confirm network label and explorer link.
- Reject a switch request; confirm a friendly error is shown.
- Disconnect and confirm the connect prompt returns.
- Switch to an unsupported chain; confirm balance reads are disabled.
- Confirm no transaction signing, approvals, or transfers are requested.
- Inspect browser console for hydration errors and check mobile layout.

## Status
The Playwright smoke tests cover rendering and the absence of signing controls. They do not yet exercise a fully injected EIP-1193 wallet in the browser. The production build and Playwright suite require dependencies/browser installation and remain unverified until run.

## Safety
Use only synthetic/test wallets. Never enter seed phrases, use production funds, or deploy contracts during tests.
