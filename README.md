# Recuperación de Frase Semilla BIP39 (Offline)

## 📖 Descripción
Este proyecto permite intentar recuperar una billetera Ethereum perdida cuando solo recuerdas 11 de las 12 palabras de una frase semilla BIP39.

El script ```recover_mnemonic_offline.js``` prueba automáticamente todas las palabras posibles y todas las posiciones, validando solo las combinaciones reales según el estándar BIP39.
No se conecta a Internet, y no expone tus semillas a ningún servicio remoto.

El script ```check_balances.js``` rastrea a partir de las combinaciones reales si alguna contiene balance en ETH usando la libreria **ethers.js** (requiere acceso a internet y una API KEY valida en **[Infura.io](https://developer.metamask.io/)**)

## 🚀 Uso rápido
### Instalar dependencias:

```bash
npm install ethers bip39
```
### Editar tus 11 palabras conocidas en la parte superior de recover-mnemonic-offline.js.

### Ejecutar el script:

```bash
node recover-mnemonic-offline.js
```
### Esperar a que termine y revisar el archivo:


- posible_wallets.json

Verificar las direcciones (una por una) en un explorador como
https://etherscan.io — sólo las direcciones, nunca las frases completas.

## ⚠️ Advertencias
- Ejecuta el script offline (sin conexión a Internet) para máxima seguridad.
- Nunca compartas tus frases semilla.
- El script solo genera direcciones públicas y no transmite ni guarda tus fondos.
- Si identificas tu dirección correcta, podrás importar esa frase en tu billetera (Metamask, Ledger, etc.) y recuperar tus fondos.

## 🛠 Requisitos
- Node.js 18 o superior
- Paquetes: ethers, bip39, fs, dotenv
## 🚀 Uso rápido
### Instalar dependencias:

```bash
npm install
```
### Crear el archivo ```palabras.txt``` e ingresar las 11 palabras conocidas (una por renglon)
```bash
echo "palabra1 palabra2 palabra3 palabra4 palabra5 palabra6 palabra7 palabra8 palabra9 palabra10 palabra11" > palabras.txt
```

### Ejecutar el script para generar las combinaciones mnemonicas validas:

```bash
node recover_mnemonic_offline.js
```
### Esperar a que termine y revisar el archivo:
- posible_wallets.json

Verificar las direcciones en un explorador como
https://etherscan.io — sólo las direcciones, nunca las frases completas.

### (Opcional) - Ejecutar el segundo Script para buscar direcciones ETH con balance (puede demorar varios minutos o incluso horas dependiendo el proveedor elegido, la cantidad de cuentas a buscar y la pausa entre peticiones):
```bash
node check_balances.js [provider] [cuentas] [pausa_ms]
```