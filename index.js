import 'dotenv/config';
import { ethers } from 'ethers';

const { INFURA_PROJECT_ID } = process.env;

const amountToSend = '0.00001';

const wallet = ethers.Wallet.createRandom();
const privateKey = wallet.privateKey;

const receiver = ethers.Wallet.createRandom().address;

const main = async () => {
    try {
        const provider = new ethers.InfuraProvider('sepolia', INFURA_PROJECT_ID);
        const senderWallet = new ethers.Wallet(privateKey, provider);

        if (!privateKey) {
            throw new Error("❌ Private key не вказано!");
        }
        if (!receiver) {
            throw new Error("❌ Адресу одержувача не вказано!");
        }
        if (!ethers.isAddress(receiver)) {
            throw new Error("❌ Невалідна адреса одержувача!");
        }

        console.log("🔑 Відправник:", senderWallet.address);
        console.log("📤 Одержувач:", receiver);

        const tx = {
            to: receiver,
            value: ethers.parseEther(amountToSend),
            gasLimit: 100000
        };
        const balance = await provider.getBalance(senderWallet.address);
        console.log("💼 Баланс відправника:", ethers.formatEther(balance), "ETH");

        if (balance === 0n) {
            throw new Error("❌ Недостатньо коштів на балансі!");
        }

        const sentTx = await senderWallet.sendTransaction(tx);

        console.log("✅ Транзакція відправлена!");
        console.log("🔗 TX Hash:", sentTx.hash);

        await sentTx.wait();
        console.log("🎉 Транзакція підтверджена!");
    } catch (e) {
        console.error("❌ Помилка:", e);
    }
};

main();