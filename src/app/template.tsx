"use client";

import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const BAR_COUNT = 5;
const EASE = [0.76, 0, 0.24, 1] as const;

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname + "-wipe"}
          className="fixed inset-0 z-[9999] pointer-events-none"
        >
          {/* TOP 5 bars — wipe DOWN from top */}
          <div className="absolute top-0 left-0 w-full h-1/2 flex">
            {Array.from({ length: BAR_COUNT }).map((_, i) => (
              <motion.div
                key={`top-${i}`}
                className="flex-1 h-full"
                style={{ backgroundColor: "#fffeffff", originY: 0 }}
                initial={{ scaleY: 1 }}
                animate={{
                  scaleY: 0,
                  transition: {
                    duration: 0.55,
                    delay: i * 0.06,
                    ease: EASE,
                  },
                }}
                exit={{
                  scaleY: 1,
                  transition: {
                    duration: 0.55,
                    delay: (BAR_COUNT - 1 - i) * 0.06,
                    ease: EASE,
                  },
                }}
              />
            ))}
          </div>

          {/* BOTTOM 5 bars — wipe UP from bottom */}
          <div className="absolute bottom-0 left-0 w-full h-1/2 flex">
            {Array.from({ length: BAR_COUNT }).map((_, i) => (
              <motion.div
                key={`bottom-${i}`}
                className="flex-1 h-full"
                style={{ backgroundColor: "#f62a99", originY: 1 }}
                initial={{ scaleY: 1 }}
                animate={{
                  scaleY: 0,
                  transition: {
                    duration: 0.55,
                    delay: i * 0.06,
                    ease: EASE,
                  },
                }}
                exit={{
                  scaleY: 1,
                  transition: {
                    duration: 0.55,
                    delay: (BAR_COUNT - 1 - i) * 0.06,
                    ease: EASE,
                  },
                }}
              />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 0.5, duration: 0.35 } }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
      >
        {children}
      </motion.div>
    </>
  );
}
