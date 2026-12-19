# KirimRame — one-transaction family remittance splitter on Stellar

Indonesian migrant workers rarely send money to one person. One payday becomes: mother, a sibling's tuition, and family savings — usually three separate transfers, three fees, three chances to mistype an address.

**KirimRame** turns that into **one Stellar transaction with multiple payment operations**: atomic (all recipients paid or none), one base fee, one memo, one verifiable hash.

## Live testnet proof
- Transaction: `09ac6ea669dc961d4bb7e132631a693f230071ab63f11515993feb461fb35f00`
- Explorer: https://stellar.expert/explorer/testnet/tx/09ac6ea669dc961d4bb7e132631a693f230071ab63f11515993feb461fb35f00
- Split: 12.5 XLM mother + 7.5 XLM tuition + 5 XLM savings = 25 XLM, single transaction, fee 100 stroops.

## Run it (Stellar testnet, free)
```bash
npm install
npm test
npm run demo
```
The demo creates throwaway testnet accounts, funds them via Friendbot, submits one multi-operation payment transaction, then reads each recipient balance back from Horizon.

## Why Stellar
- Multi-operation transactions make atomic family splits native, no smart contract needed.
- ~5 second finality and sub-cent fees fit small remittances.
- Path payments and anchors are the natural next step: sender pays in one asset, family receives IDR-stable value via a local anchor.

## Roadmap
1. Claimable balances for recipients who do not have an account yet.
2. Path-payment quotes (XLM → IDR stablecoin) with slippage guard.
3. Recurring payday templates and address book with federation addresses.
4. Anchor cash-out integration for Indonesia.

## Safety
Testnet only in this demo. No mainnet funds, no custody, keys are generated locally and never leave the device. MIT license.
