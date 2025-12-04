import { useState } from "react";
import { motion } from "motion/react";

export default function AnimatedButton() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={() => setIsHovered(true)}
      onTouchEnd={() => setIsHovered(false)}
      onTouchCancel={() => setIsHovered(false)}
      className="relative inline-flex overflow-hidden items-center cursor-pointer self-start border border-zinc-200 rounded-xl">
      <motion.span
        initial={{ y: 0 }}
        animate={isHovered ? { y: -40 } : { y: 0 }}
        transition={{ duration: 0.3 }}
        className="text-xs font-semibold px-5 py-3">
        Get Started
      </motion.span>

      <motion.span
        initial={{ y: 40 }}
        animate={isHovered ? { y: 0 } : { y: 40 }}
        transition={{ duration: 0.3 }}
        className="text-xs font-semibold px-5 py-3 absolute top-0 left-0">
        Get Started
      </motion.span>
    </button>
  );
}
