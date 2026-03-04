"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { MenuOverlay } from "./MenuOverlay";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed w-full top-0 left-0 px-[3vw] py-[2.5vh] flex items-start justify-between text-white z-50 pointer-events-none">
        <Link href="/" className="logo flex flex-col uppercase pointer-events-auto leading-none">
          <div className="flex items-center gap-1.5 leading-[0.82]">
            <span className="vc-font text-[52px]">MOHD</span>
            <motion.svg
              width="28" height="28" viewBox="0 0 24 24" fill="currentColor"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="text-[#f62a99] mt-1"
            >
              <path d="M12 0L13.5 7.5L21 6L15.5 11.5L21 17L13.5 15.5L12 24L10.5 15.5L3 17L8.5 11.5L3 6L10.5 7.5L12 0Z" />
            </motion.svg>
          </div>
          <span className="vc-font text-[52px] leading-[0.82]">JASIL</span>
        </Link>
        
        <div className="flex items-center gap-8 pointer-events-auto">
          <motion.button 
            className="p-3 rounded-sm flex flex-col gap-1.5 transition-transform cursor-pointer"
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(true)}
          >
            <div className="flex gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
            </div>
            <div className="flex gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
              <div className="w-1.5 h-1.5 rounded-full bg-white" />
            </div>
          </motion.button>
        </div>
      </header>

      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}