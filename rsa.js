const crypto = require("crypto");// built-in nodejs 


// STEP 1: Generate RSA key pair (public + private)
const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
  modulusLength: 2048, // key size (2048 bits is secure in practice)
});
console.log("publicKey : " , publicKey);
console.log("privateKey : " , privateKey );

// message to sign
const message = "Pay Alice $100";

// STEP 2: Creating  signer object with SHA256 hashing
const signer = crypto.createSign("sha256");

// STEP 3: Putting message into the signer obj
signer.update(message);

// STEP 4: Finalize the  (no more data will be added)
signer.end();

// STEP 5: Generate a digital signature using the PRIVATE key
// (only the owner of the private key can do this)
const signature = signer.sign(privateKey, "base64");
console.log(message);
console.log("Digital Signature:", signature);

// ---- VERIFICATION----

// STEP 6: Create a verifier object (same algorithm: SHA256)
const verifier = crypto.createVerify("sha256");

// STEP 7: Put the received message into the verifier
verifier.update(message);

// STEP 8: Finalize input
verifier.end();

// STEP 9: Verify signature using the PUBLIC key
// (anyone with the public key can check authenticity)
const isValid = verifier.verify(publicKey, signature, "base64");
console.log("Is signature valid?", isValid);
