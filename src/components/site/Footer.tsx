"use client";

import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white min-h-[70vh] flex flex-col items-start justify-end px-[5vw] pb-[6vh] pt-[12vw]">
      <motion.h2
        className="vc-font text-[clamp(50px,10vw,160px)] leading-[0.85] tracking-tighter uppercase text-white"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        viewport={{ once: true }}
      >
        START SOMETHING
        <br />
        GREAT TOGETHER
      </motion.h2>

      <div className="mt-[6vw] w-full flex items-end justify-between border-t border-white/10 pt-8">
        <div className="flex gap-8 mono-font text-[10px] uppercase tracking-widest">
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-40 hover:opacity-100 transition-opacity duration-300"
          >
            Instagram
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-40 hover:opacity-100 transition-opacity duration-300"
          >
            LinkedIn
          </a>
          <a
            href="https://dribbble.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-40 hover:opacity-100 transition-opacity duration-300"
          >
            Dribbble
          </a>
          <a
            href="mailto:hello@sunhung.net"
            className="opacity-40 hover:opacity-100 transition-opacity duration-300"
          >
            hello@sunhung.net
          </a>
        </div>
        <p className="mono-font text-[9px] opacity-20 tracking-[4px] uppercase text-right">
          © 2026 SUN HUNG. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
