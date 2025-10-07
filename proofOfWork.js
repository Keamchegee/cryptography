const SHA256 = require('crypto-js/sha256');
const TARGET_DIFFICULTY = BigInt(0x0fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff);
const MAX_TRANSACTIONS = 10;

const mempool = [];
const blocks = [];

function addTransaction(transaction) {
    // add transaction to mempool
     mempool.push(transaction);
}

function mine() {
    // mine a block
    let addBlock={id:blocks.length,
                  transactions:[]}
     for(let i=0;i<MAX_TRANSACTIONS && mempool.length >0; i++){
         addBlock.transactions.push(mempool.shift());
     }
    //blocks.push(addBlock);
       //adding nonce property
       addBlock.nonce=0;
       //mining the block to find hash less than target
       while(true){
    let hash=SHA256(JSON.stringify(addBlock)).toString();
    const hashInt=BigInt("0x"+hash);
    if(hashInt<TARGET_DIFFICULTY){
     addBlock.hash=hash;
     break;
    }
    addBlock.nonce++;
       }
       blocks.push(addBlock);

}

module.exports = {
    TARGET_DIFFICULTY,
    MAX_TRANSACTIONS,
    addTransaction, 
    mine, 
    blocks,
    mempool
};