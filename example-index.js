const SHA256 = require('crypto-js/sha256');


class CryptoBlock {
    constructor(index, timestamp, data, previousHash = '') {
        this.index = index;
        this.timestamp = timestamp;
        this.data = data;
        this.previousHash = previousHash;
        this.hash = this.calculateHash();
        this.nonce = 0;
    }

    calculateHash() {
        return SHA256(this.index + this.previousHash + this.timestamp + JSON.stringify(this.data) + this.nonce).toString();
    }

    proofOfWork(difficulty) {
        while (this.hash.substring(0, difficulty) !== Array(difficulty + 1).join("0")) {
            this.nonce++;
            this.hash = this.calculateHash();
        }
    }
}

class CryptoBlockchain {
    constructor() {
        this.chain = [this.createGenesisBlock()];
        this.difficulty = 4;
    }  
    createGenesisBlock() {
        return new CryptoBlock(0, new Date().toISOString(), "Genesis Block", "0");
    }

    obtainLatestBlock() {
        return this.chain[this.chain.length - 1];
    }

    addNewBlock(newBlock) {
        newBlock.previousHash = this.obtainLatestBlock().hash;
        newBlock.proofOfWork(this.difficulty);
        this.chain.push(newBlock);
    }

    checkChainValidity() {
        for (let i = 1; i < this.chain.length; i++) {
            const currentBlock = this.chain[i];
            const previousBlock = this.chain[i - 1];
            if (currentBlock.hash !== currentBlock.calculateHash()) {
                return false;
            }
            if (currentBlock.previousHash !== previousBlock.hash) {
                return false;
            }
        }
        return true;
    }
}

let theBlockChainCoder = new CryptoBlockchain();
theBlockChainCoder.addNewBlock(new CryptoBlock(1, new Date().toISOString() , { amount: 4 , sender: "Alice", receiver: "Bob" }));
theBlockChainCoder.addNewBlock(new CryptoBlock(2, new Date().toISOString(), { amount: 8 , sender: "Bob", receiver: "Charlie" }));


console.log(JSON.stringify(theBlockChainCoder, null, 4));