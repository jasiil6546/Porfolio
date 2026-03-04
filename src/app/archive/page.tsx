"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/site/Header";
import { HonorsBadge } from "@/components/site/HonorsBadge";
import { Footer } from "@/components/site/Footer";

import { ArchiveList } from "@/components/site/ArchiveList";
import { projects } from "@/data/site";

export default function ArchivePage() {
  return (
    <main className="main-wrapper bg-black pb-20">
      <Header />
      <HonorsBadge />

      <section className="section items-start pt-[10vw]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full"
        >
          <p className="label opacity-40">Archive</p>
          <h1 className="text-[10vw] vc-font tracking-tighter">ALL WORKS</h1>
          <p className="mt-10 max-w-lg opacity-60 mono-font text-sm">
            A COMPREHENSIVE COLLECTION OF TECHNOLOGY, EXHIBITIONS, NEWS, AND VISUAL STORIES 
            CRAFTED OVER THE YEARS.
          </p>
          
          <ArchiveList projects={projects} />
        </motion.div>
      </section>

      <Footer />
    </main>
  );
}
