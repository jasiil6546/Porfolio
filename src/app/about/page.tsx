"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Header } from "@/components/site/Header";
import { HonorsBadge } from "@/components/site/HonorsBadge";
import { Footer } from "@/components/site/Footer";

export default function AboutPage() {
  return (
    <main className="main-wrapper bg-[#E60000]">
      <Header />
      <HonorsBadge />

      <section className="section items-start pt-[15vw]">
        <motion.div
           initial={{ opacity: 0, y: 40 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1 }}
           className="w-full"
        >
          <div className="flex flex-col md:flex-row gap-20">
            <div className="flex-1">
              <p className="label !text-white opacity-60">About</p>
              <h1 className="text-[14vw] text-white leading-[0.8] tracking-tighter vc-font">SUN<br/>HUNG</h1>
              
              <div className="mt-20 max-w-xl">
                 <p className="text-4xl leading-tight vc-font mb-10">
                   FULL STACK WEB & UIUX DESIGNER BASED IN SAIGON, VIETNAM.
                 </p>
                 <p className="opacity-80 text-lg mono-font leading-relaxed">
                   Sun Hung is crafting high-quality websites and brands for both high-growth startups 
                   and global enterprises. With over 8 years of experience, he combines strategic 
                   thinking with cutting-edge visual design.
                 </p>
              </div>
            </div>

            <div className="flex-1 relative aspect-[3/4] md:aspect-auto md:h-[80vh] overflow-hidden rounded-sm bg-black/20">
               <Image 
                 src="https://framerusercontent.com/images/Ip2rkA6p6IG4vRPUA4puyhk4sE.png"
                 alt="Sun Hung"
                 fill
                 className="object-cover"
               />
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
