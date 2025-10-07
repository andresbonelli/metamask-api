// recover-mnemonic-offline.js
import { ethers } from "ethers";
import * as bip39 from "bip39";
import fs from "fs";

// === ⚙️ CONFIGURA TUS DATOS AQUÍ ===
const knownWords = [
  "word1", "word2", "word3", "word4", "word5", "word6",
  "word7", "word8", "word9", "word10", "word11"
];

// === NO MODIFICAR DE AQUÍ EN ADELANTE ===
const wordlist = bip39.wordlists.english;
let results = [];
let testedCount = 0;
let validCount = 0;

console.log("🧩 Iniciando búsqueda OFFLINE de combinaciones válidas...");

for (const candidateWord of wordlist) {
  for (let position = 0; position <= 11; position++) {
    const candidateMnemonic = [
      ...knownWords.slice(0, position),
      candidateWord,
      ...knownWords.slice(position)
    ].join(" ");

    // Validar estructura BIP39 (descarta la mayoría)
    if (!bip39.validateMnemonic(candidateMnemonic)) continue;
    validCount++;

    const wallet = ethers.Wallet.fromPhrase(candidateMnemonic);
    const address = wallet.address;

    results.push({
      mnemonic: candidateMnemonic,
      address: address,
    });

    testedCount++;
    if (testedCount % 200 === 0) {
      console.log(`⏳ Progreso: ${testedCount} combinaciones válidas hasta ahora...`);
    }
  }
}

// Guardar resultados en archivo JSON local
fs.writeFileSync("posible_wallets.json", JSON.stringify(results, null, 2));

console.log("✅ Proceso terminado!");
console.log(`🧩 Frases válidas encontradas: ${validCount}`);
console.log("📁 Resultados guardados en: posible_wallets.json");
console.log("⚠️ Revisa manualmente las direcciones en etherscan.io o similar.");