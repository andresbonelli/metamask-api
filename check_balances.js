import { ethers } from "ethers";
import fs from "fs";
import dotenv from "dotenv";

dotenv.config();

const args = process.argv.slice(2);
const provider_type = args[0] || "infura";
const accounts = parseInt(args[1]) || 10;
const delay = parseInt(args[2]) || 300;

const providers = {
  infura: `https://mainnet.infura.io/v3/${process.env.INFURA_API_KEY}`,
  alchemy: `https://eth-mainnet.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY}`
};

if (!providers[provider_type]) {
  console.error("❌ Provider debe ser 'infura' o 'alchemy'");
  process.exit(1);
}

const wallets = JSON.parse(fs.readFileSync('./posible_wallets.json', 'utf8'));
const provider = new ethers.JsonRpcProvider(providers[provider_type]);

console.log(`🔧 Configuración:`);
console.log(`   Provider: ${provider_type}`);
console.log(`   Cuentas por frase: ${accounts}`);
console.log(`   Pausa: ${delay}ms`);
console.log(`   Total frases: ${wallets.length}`);
console.log(`   Total verificaciones: ${wallets.length * accounts}\n`);

for (let i = 0; i < wallets.length; i++) {
  const { mnemonic } = wallets[i];
  
  for (let accountIndex = 0; accountIndex < accounts; accountIndex++) {
    const path = `m/44'/60'/0'/0/${accountIndex}`;
    const wallet = ethers.HDNodeWallet.fromPhrase(mnemonic, undefined, path);
    const address = wallet.address;
    
    const balance = await provider.getBalance(address);
    const balanceEth = ethers.formatEther(balance);
    
    if (balance > 0n || balanceEth !== "0.0") {
      console.log(`\n🎉 ENCONTRADA!\nDirección: ${address}\nBalance: ${balanceEth} ETH\nFrase: ${mnemonic}\nPath: ${path}\n`);
      fs.appendFileSync('encontradas.txt', `${address}|${balanceEth}|${mnemonic}|${path}\n`);
    }
    
    await new Promise(resolve => setTimeout(resolve, delay));
  }
  
  if ((i + 1) % 10 === 0) console.log(`Progreso: ${i + 1}/${wallets.length} frases`);
}

console.log("\n✅ Verificación completada");