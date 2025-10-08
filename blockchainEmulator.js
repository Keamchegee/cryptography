
const SHA256 = require('crypto-js/sha256');
//sample block blueprint
class Block {
    constructor( data){
        this.data=data;
    }
    toHash() {
        return SHA256(this.data + this.previousHash);// a hash!
    }
}
//The crude blockchain emulator class
class Blockchain {
    constructor() {
        this.chain = [  ];//array to hold the blocks
          //the genesis block
          this.genBlock=new Block("KEAM");//any string will work 
           this.genBlock.hash=this.genBlock.toHash();
          this.chain.push(this.genBlock);
               
    
    
    }

    addBlock(newBlock){
        
        //accessing previous block hash
        newBlock.previousHash=this.chain.at(-1).hash;
        //hashing the present block before adding it to chain
        newBlock.hash=newBlock.toHash();
        //just a  sunsequent block!!
        this.chain.push(newBlock);
    }
    isValid(){
        for (let i=1;i<this.chain.length;i++){
            if(this.chain[i].previousHash.toString()!=this.chain[i-1].toHash().toString()){
                 return false;
            }        
        
           
        }
        return true;
    }


}

module.exports = Blockchain;