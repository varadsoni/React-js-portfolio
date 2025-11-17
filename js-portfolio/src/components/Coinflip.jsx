import React, { useState } from "react";
import { motion } from "framer-motion";

export default function CoinFlip() {
  const [side, setSide] = useState(null);
  const [flipping, setFlipping] = useState(false);

  const flipCoin = () => {
    if (flipping) return;
    setFlipping(true);
    setSide(null);
    setTimeout(() => {
      const result = Math.random() < 0.5 ? "Heads" : "Tails";
      setSide(result);
      setFlipping(false);
    }, 1000);
  };

  return (
    <section className="site-section" id="coinflip">
      <h3 className="section-title">Coin Flip</h3>
      <motion.div
        className="coin"
        animate={{
          rotateY: flipping ? 720 : 0,
        }}
        transition={{ duration: 1, ease: "easeInOut" }}
        onClick={flipCoin}
      >
        {flipping ? (
          <div className="coin-face">🪙</div>
        ) : side ? (
          <div className="coin-face">{side}</div>
        ) : (
          <div className="coin-face">Click to Flip</div>
        )}
      </motion.div>
    </section>
  );
}