"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/site/Header";
import { HonorsBadge } from "@/components/site/HonorsBadge";
import { Footer } from "@/components/site/Footer";

export default function ContactPage() {
  return (
    <main className="main-wrapper bg-black">
      <Header />
      <HonorsBadge />

      <section className="section items-start pt-[15vw] pb-[10vw]">
        <motion.div
           initial={{ opacity: 0, y: 40 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1 }}
           className="w-full"
        >
          <p className="label opacity-40">Contact</p>
          <h1 className="text-[13vw] leading-[0.85] tracking-tighter mb-20 vc-font">
            HELLO!<br/>
            NI HAO!<br/>
            XIN CHÀO!
          </h1>
          
          <div className="flex flex-col md:flex-row justify-between items-end w-full mt-20 border-t border-white/10 pt-10">
            <div className="flex flex-col gap-2 scale-font">
               <p className="opacity-40 text-[10px] mono-font mb-2">SAY HI</p>
               <a 
                 href="mailto:hello@sunhung.net" 
                 className="text-4xl md:text-6xl hover:italic transition-all vc-font"
               >
                 hello@sunhung.net
               </a>
            </div>
            
            <div className="flex gap-10 text-[10px] uppercase tracking-widest opacity-40 mt-10 md:mt-0">
              <a href="#" className="hover:opacity-100 transition-opacity">Instagram</a>
              <a href="#" className="hover:opacity-100 transition-opacity">LinkedIn</a>
              <a href="#" className="hover:opacity-100 transition-opacity">Dribbble</a>
            </div>
          </div>
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
