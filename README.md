# Web3 Token Transfer Script

Скрипт для відправки ETH у мережі Sepolia testnet.

## Встановлення
```bash
npm install
```

## Налаштування

Створіть файл `.env`:
```
INFURA_PROJECT_ID=your_infura_id
PRIVATE_KEY=your_private_key
RECEIVER_ADDRESS=0x...
AMOUNT=0.00001
```

## Використання
```bash
node index.js
# або з параметрами:
node index.js YOUR_PRIVATE_KEY RECEIVER_ADDRESS 0.00001
```

## Важливо

⚠️ Гаманець повинен мати ETH для gas fees!