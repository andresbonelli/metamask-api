// recover-mnemonic-offline.js
import { ethers } from "ethers";
import * as bip39 from "bip39";
import fs from "fs";

// === 1️⃣ Leer las 11 palabras desde un archivo ===
const content = fs.readFileSync('./palabras.txt', 'utf8')
  .replace(/\r/g, ' ')
  .replace(/\n/g, ' ')
  .trim();

const knownWords = content.split(/\s+/); // separa por espacio o salto de línea

if (knownWords.length !== 11) {
  console.error(`❌ Debes tener exactamente 11 palabras en "palabras.txt" (hay ${knownWords.length}).`);
  process.exit(1);
}

console.log(`📖 Palabras cargadas: ${knownWords.join(' ')}`);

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