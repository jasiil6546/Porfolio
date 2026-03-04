"use client";

import { motion } from "framer-motion";

export function HonorsBadge() {
  return (
    <motion.a
      href="https://www.awwwards.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed z-[999] right-0 top-1/2 -translate-y-1/2 bg-[#9BD4D7] text-white w-[53px] h-[171px] flex flex-col items-center py-4"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      transition={{ delay: 1, duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }}
      whileHover={{ scale: 0.95 }}
    >
      <span className="font-bold text-xl mb-4">W.</span>
      <span className="text-[10px] tracking-widest uppercase origin-center rotate-[-90deg] mt-10 whitespace-nowrap">
        Honors
      </span>
    </motion.a>
  );
}
