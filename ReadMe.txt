# 1. Compile contract
npx hardhat compile

# 2. Jalankan semua test
npx hardhat test

# 3. Jalankan local node (terminal baru)
npx hardhat node

# 4. Deploy ke localhost
npx hardhat ignition deploy ./ignition/modules/PromoToken.ts --network localhost
```

---

## Perbedaan Viem vs Ethers (ringkasan)

| Aksi | Ethers.js (Hardhat 2) | Viem (Hardhat 3) |
|---|---|---|
| Deploy | `ContractFactory.deploy()` | `hre.viem.deployContract()` |
| Baca data | `contract.nama()` | `contract.read.nama()` |
| Tulis data | `contract.nama()` | `contract.write.nama()` |
| Alamat wallet | `signer.address` | `walletClient.account.address` |
| BigInt | `ethers.parseEther("100")` | `100n * 10n ** 18n` |

---

Struktur akhir project kamu:
```
web3-promo-dapp/
├── contracts/
│   └── PromoToken.sol
├── ignition/
│   └── modules/
│       └── PromoToken.ts
├── test/
│   └── PromoToken.test.ts
├── .env
├── .gitignore
├── hardhat.config.ts
├── package.json
└── tsconfig.json



curl http://127.0.0.1:8545 -X POST -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","method":"eth_chainId","params":[],"id":1}'