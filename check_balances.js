import { ethers } from "ethers";
import fs from "fs";
import dotenv from "dotenv";

dotenv.config();

const wallets = JSON.parse(fs.readFileSync('./posible_wallets.json', 'utf8'));
const provider = new ethers.JsonRpcProvider(`https://mainnet.infura.io/v3/${process.env.INFURA_API_KEY}`);
const ACCOUNTS_TO_CHECK = 10;

console.log(`Verificando ${wallets.length} frases × ${ACCOUNTS_TO_CHECK} cuentas...\n`);

for (let i = 0; i < wallets.length; i++) {
  const { mnemonic } = wallets[i];
  
  for (let accountIndex = 0; accountIndex < ACCOUNTS_TO_CHECK; accountIndex++) {
    const path = `m/44'/60'/0'/0/${accountIndex}`;
    const wallet = ethers.HDNodeWallet.fromPhrase(mnemonic, undefined, path);
    const address = wallet.address;
    
    const balance = await provider.getBalance(address);
    const balanceEth = ethers.formatEther(balance);
    
    if (balanceEth !== "0.0") {
      console.log(`\n🎉 ENCONTRADA!\nDirección: ${address}\nBalance: ${balanceEth} ETH\nFrase: ${mnemonic}\nPath: ${path}\n`);
      fs.appendFileSync('encontradas.txt', `${address}|${balanceEth}|${mnemonic}|${path}\n`);
    }
    
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  
  if ((i + 1) % 10 === 0) console.log(`Progreso: ${i + 1}/${wallets.length} frases`);
}

console.log("\n✅ Verificación completada");