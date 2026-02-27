import React, { useEffect, useState } from "react";
import {
  Connection,
  PublicKey,
  Transaction,
  SystemProgram,
  sendAndConfirmTransaction,
} from "@solana/web3.js";
import { Buffer } from "buffer";

const TransferSOL = () => {
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    window.Buffer = Buffer;
  }, []);

  const handleTransfer = async () => {
    if (!window.solana) {
      alert("Phantom wallet not found. Please install it.");
      return;
    }

    try {
      const { publicKey } = await window.solana.connect();
      const connection = new Connection(
        "https://omniscient-hardworking-feather.solana-devnet.quiknode.pro/1277ce41ab7cbe6879f48f5f2e550bc5a2ca6c63"
      );

      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: publicKey,
          toPubkey: new PublicKey(recipient),
          lamports: amount * 1e9,
        })
      );

      const { blockhash } = await connection.getLatestBlockhash();
      transaction.recentBlockhash = blockhash;
      transaction.feePayer = new PublicKey(publicKey);

      const signature = await window.solana.signAndSendTransaction(transaction);
      console.log("signature", signature);
      // await sendAndConfirmTransaction(connection, transaction, [publicKey]);
      console.log("-=-=-=-=-=-=1");

      await fetch("http://localhost:8001/")
        // .then((resp) => resp.json())
        .then((data) => alert(data));
    } catch (error) {
      console.error("Transfer failed:", error);
      alert("Transfer failed! Check console for details.");
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Recipient Address"
        value={recipient}
        onChange={(e) => setRecipient(e.target.value)}
      />
      <input
        type="number"
        placeholder="Amount in SOL"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={handleTransfer}>Send SOL</button>
    </div>
  );
};

export default TransferSOL;
