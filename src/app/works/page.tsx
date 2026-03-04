"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Header } from "@/components/site/Header";
import { HonorsBadge } from "@/components/site/HonorsBadge";
import { Footer } from "@/components/site/Footer";
import { projects } from "@/data/site";

import { ProjectBlock } from "@/components/site/ProjectBlock";

export default function WorksPage() {
  return (
    <main className="main-wrapper bg-black">
      <Header />
      <HonorsBadge />

      <section className="section items-center justify-center pt-[15vw] pb-[5vw]">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
           className="text-center w-full"
        >
          <p className="label opacity-40">Works</p>
          <h1 className="text-[12vw] vc-font tracking-tighter uppercase leading-[0.85]">Selected<br/>Projects</h1>
        </motion.div>
      </section>

      <div className="works-blocks relative z-20">
        {projects.map((project) => (
          <ProjectBlock key={project.slug} project={project} />
        ))}
      </div>

      <Footer />
    </main>
  );
}
