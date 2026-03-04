"use client";

import { motion, AnimatePresence, Variants } from "framer-motion";
import Link from "next/link";
import { navLinks } from "@/data/site";

export function MenuOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const menuVariants: Variants = {
    closed: { scaleY: 0, originY: 0 },
    opened: { 
      scaleY: 1, 
      originY: 0,
      transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as any }
    },
    exit: { 
      scaleY: 0, 
      transition: { duration: 0.8, delay: 0.5, ease: [0.76, 0, 0.24, 1] as any }
    }
  };

  const itemVariants: Variants = {
    closed: { y: 100, opacity: 0 },
    opened: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { delay: 0.5 + i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }
    }),
    exit: (i: number) => ({
      y: 100,
      opacity: 0,
      transition: { delay: i * 0.05, duration: 0.5 }
    })
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          className="fixed inset-0 z-[1000] bg-black text-white flex flex-col justify-center overflow-hidden"
          variants={menuVariants}
          initial="closed"
          animate="opened"
          exit="exit"
        >
          {/* Subtle dot background pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" 
               style={{ 
                 backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
                 backgroundSize: '24px 24px'
               }} 
          />

          <div className="absolute top-[2.5vw] right-[4vw] z-[1002]">
            <button 
              onClick={onClose} 
              className="bg-white p-3 rounded-sm flex flex-col gap-1 transition-transform hover:rotate-90 active:scale-90"
            >
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-black" />
                <div className="w-1.5 h-1.5 rounded-full bg-black" />
              </div>
              <div className="flex gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-black" />
                <div className="w-1.5 h-1.5 rounded-full bg-black" />
              </div>
            </button>
          </div>

          <nav className="flex flex-col gap-2 px-[10vw]">
            {navLinks.map((link, i) => (
              <motion.div 
                key={link.href} 
                custom={i}
                variants={itemVariants}
                className="overflow-hidden"
              >
                <Link 
                  href={link.href} 
                  onClick={onClose}
                  className="text-[12vw] vc-font hover:italic hover:text-[#f62a99] transition-all leading-[0.9] block"
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          <motion.div 
             className="mt-20 px-[10vw] flex gap-8 text-xs opacity-40 uppercase tracking-[0.2em] mono-font"
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 0.4, y: 0 }}
             transition={{ delay: 1.2 }}
          >
             <a href="#" className="hover:opacity-100 transition-opacity">LinkedIn</a>
             <a href="#" className="hover:opacity-100 transition-opacity">Instagram</a>
             <a href="#" className="hover:opacity-100 transition-opacity">Dribbble</a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
