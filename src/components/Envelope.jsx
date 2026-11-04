import { motion } from "framer-motion";
import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";

function Envelope({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;

    setIsOpening(true);
    setTimeout(onOpen, 1800);
  };

  return (
    <div className="envelope-page">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="envelope-content"
      >
        <Sparkles size={30} />
        <p className="section-eyebrow">With love &amp; blessings</p>
        <h1>Tharindu &amp; Nimalsha</h1>
        <p className="envelope-subtitle">A beautiful homecoming celebration</p>

        <motion.button
          type="button"
          onClick={handleOpen}
          whileHover={!isOpening ? { scale: 1.04 } : {}}
          whileTap={!isOpening ? { scale: 0.97 } : {}}
          className="envelope-card"
          aria-label="Open your homecoming invitation"
          disabled={isOpening}
        >
          <span className="envelope-body" aria-hidden="true">
            <Heart size={35} fill="currentColor" />
          </span>
          <motion.span
            aria-hidden="true"
            animate={isOpening ? { rotateX: 180 } : { rotateX: 0 }}
            transition={{ duration: 0.8 }}
            className="envelope-flap"
          />
          <motion.span
            aria-hidden="true"
            animate={isOpening ? { y: -110, opacity: 0 } : { y: 0 }}
            transition={{ duration: 1 }}
            className="envelope-letter"
          >
            <Heart size={22} />
            <p>YOU ARE INVITED</p>
            <p>Homecoming</p>
          </motion.span>
        </motion.button>

        <motion.p
          animate={{ opacity: [0.55, 1, 0.55] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="envelope-instructions"
        >
          {isOpening ? "OPENING YOUR INVITATION..." : "TAP TO OPEN YOUR INVITATION"}
        </motion.p>
        <p className="envelope-date">02 DECEMBER 2026 · 10.00 AM</p>
      </motion.div>
    </div>
  );
}

export default Envelope;
