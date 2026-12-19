import { Keypair, Horizon, TransactionBuilder, Networks, Operation, Asset, Memo, BASE_FEE } from "@stellar/stellar-sdk";

const server = new Horizon.Server("https://horizon-testnet.stellar.org");

export function validateSplit(recipients) {
  if (!Array.isArray(recipients) || recipients.length < 2) throw new Error("need at least 2 recipients");
  for (const r of recipients) {
    if (!r.name || !(Number(r.amount) > 0)) throw new Error(`invalid recipient ${JSON.stringify(r)}`);
    if (r.destination && !/^G[A-Z2-7]{55}$/.test(r.destination)) throw new Error(`bad Stellar address for ${r.name}`);
  }
  const total = recipients.reduce((s, r) => s + Number(r.amount), 0);
  return { total: total.toFixed(7), count: recipients.length, feeEstimateStroops: Number(BASE_FEE) };
}

async function fund(kp) {
  const res = await fetch(`https://friendbot.stellar.org/?addr=${kp.publicKey()}`);
  if (!res.ok) throw new Error(`friendbot ${res.status}`);
  return res.json();
}

export async function runDemo() {
  const sender = Keypair.random();
  const family = [
    { name: "Ibu (mother)", amount: "12.5" },
    { name: "Adik (sibling tuition)", amount: "7.5" },
    { name: "Tabungan keluarga (family savings)", amount: "5" },
  ].map(r => ({ ...r, kp: Keypair.random() }));
  const plan = validateSplit(family.map(({name, amount}) => ({name, amount})));
  console.log("KirimRame plan:", plan);
  await fund(sender);
  for (const f of family) await fund(f.kp);
  const account = await server.loadAccount(sender.publicKey());
  const tx = new TransactionBuilder(account, { fee: BASE_FEE, networkPassphrase: Networks.TESTNET })
    .addMemo(Memo.text("KirimRame family split"));
  for (const f of family) tx.addOperation(Operation.payment({ destination: f.kp.publicKey(), asset: Asset.native(), amount: f.amount }));
  const built = tx.setTimeout(60).build();
  built.sign(sender);
  const result = await server.submitTransaction(built);
  console.log("TX_HASH", result.hash);
  console.log("EXPLORER", `https://stellar.expert/explorer/testnet/tx/${result.hash}`);
  for (const f of family) {
    const acc = await server.loadAccount(f.kp.publicKey());
    const bal = acc.balances.find(b => b.asset_type === "native")?.balance;
    console.log(`RECIPIENT ${f.name} ${f.kp.publicKey()} balance=${bal} XLM`);
  }
  return result.hash;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runDemo().catch(e => { console.error(e.response?.data || e); process.exit(1); });
}
