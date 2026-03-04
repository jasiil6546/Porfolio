"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Header } from "@/components/site/Header";
import { HonorsBadge } from "@/components/site/HonorsBadge";
import { Footer } from "@/components/site/Footer";
import { Project } from "@/data/site";

export function ProjectDetailsClient({ project }: { project: Project }) {
  return (
    <main className="main-wrapper" style={{ backgroundColor: project.color || '#0a0a0a' }}>
      <Header />
      <HonorsBadge />

      <section className="section items-start pt-[15vw]">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="w-full"
        >
          <div className="flex justify-between items-end mb-4 border-b border-white/20 pb-4">
             <p className="opacity-60 mono-font text-[10px] tracking-widest uppercase">{project.category}</p>
             <p className="opacity-60 mono-font text-[10px] tracking-widest uppercase">{project.year || "2024"}</p>
          </div>
          <h1 className="text-[14vw] vc-font tracking-tighter leading-[0.8] uppercase">
            {project.title}
          </h1>
          {project.subtitle && (
             <p className="opacity-60 mono-font text-sm tracking-widest uppercase mt-8 border-t border-white/20 pt-4">
               {project.subtitle}
             </p>
          )}
        </motion.div>
      </section>

      <section className="relative w-[90vw] mx-auto aspect-video overflow-hidden rounded-sm my-[5vw]">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full relative"
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            priority
          />
        </motion.div>
      </section>

      <section className="section pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[10vw]">
          <div className="flex flex-col gap-[3vw]">
            <div>
              <p className="opacity-40 text-[10px] mono-font tracking-widest uppercase mb-4">Challenge</p>
              <p className="text-[3vw] vc-font uppercase leading-[0.9]">
                Creating a digital experience that resonates with the brand's core values.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-[3vw]">
            <div>
              <p className="opacity-40 text-[10px] mono-font tracking-widest uppercase mb-4">Solution</p>
              <p className="opacity-70 leading-relaxed mono-font">
                Developing a typography-first approach with immersive scroll interactions 
                and a sophisticated color palette transition. The focus was on 
                high-fidelity motion and micro-interactions that feel responsive and alive.
              </p>
            </div>
            <div className="border-t border-white/20 pt-[3vw] flex justify-between">
               <div>
                  <p className="opacity-40 text-[10px] mono-font tracking-widest uppercase mb-2">My Role</p>
                  <p className="text-sm vc-font uppercase">UIUX Designer / Developer</p>
               </div>
               <div className="text-right">
                  <p className="opacity-40 text-[10px] mono-font tracking-widest uppercase mb-2">Live Site</p>
                  <a href="#" className="text-sm hover:italic hover:text-[#f62a99] transition-all vc-font uppercase underline underline-offset-4">Visit Project ↗</a>
               </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
