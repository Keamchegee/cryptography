# RSA Signing & Verification (Node.js)

Simple example script that demonstrates RSA digital signature creation and verification using Node.js's built-in `crypto` module.
The script shows the full flow: 
     generate a key pair, 
     hash and sign the message
     verify the signature with the **public key**.
 Every step in the example script is commented to explain what is happening.

---

## Prerequisites

* Node.js v12+ (preferably v14 or newer)
* No external packages required (uses Node js built-in `crypto`)

---

## How to run

1. Save the example script as `rsa.js`.
2. Run it with Node:

```bash
node rsa.js
```

You should see output similar to:

```
Digital Signature: <long-base64-string>
Is signature valid? true
```

If you change the message after the signature is created, verification will print `false`.

---

## What the script demonstrates (step-by-step)

1. **Key generation** — creates a private/public RSA key pair (`generateKeyPairSync`).
2. **Signing** — the message is fed into a `Sign` object using `sha256`, finalized, and signed with the **private key** to produce a base64 signature.
3. **Verification** — the same message is fed into a `Verify` object; the signature is verified using the **public key**. If the message was altered or the signature forged, verification fails.

---

## Security notes

* This script uses keys generated at runtime for demonstration. In real applications:

  * Store private keys securely (HSM, key vault, or encrypted files).
  * Do not generate or publish private keys on each startup.
  * Use appropriate key sizes (2048+ bits for RSA) and well-vetted libraries/patterns.
  * Prefer established protocols for production (TLS, JWT with proper key management).
* Never share your private key.

---

## Extending the example

* Save generated keys to files (`.pem`) and reuse them across runs.
* Replace the message with a cryptographic hash (e.g., hash of a payload) before signing — this mirrors real-world signing workflows.
* Switch to elliptic-curve signatures (ECDSA) to study smaller keys / faster operations.



Keam Chegee
