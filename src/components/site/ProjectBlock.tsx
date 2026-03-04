"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Project } from "@/data/site";
import Link from "next/link";

export function ProjectBlock({ project }: { project: Project }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-60, 60]);
  const titleY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <Link href={`/works/${project.slug}`}>
      <section
        ref={containerRef}
        className="relative h-screen flex flex-col items-center justify-center overflow-hidden cursor-pointer group"
        style={{ backgroundColor: project.color || "#0a0a0a" }}
      >
        
        <motion.div
          className="absolute inset-0 z-0"
          style={{ y: imageY }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-700"
          />
        </motion.div>

        
        <div className="absolute inset-0 bg-black/30 z-[1] group-hover:bg-black/10 transition-all duration-700" />

        
        <motion.p
          className="absolute top-[6vh] left-[5vw] mono-font text-[10px] tracking-[0.3em] uppercase text-white/60 z-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {project.category} — {project.year}
        </motion.p>

       
        <motion.h2
          className="relative z-10 text-center vc-font text-[clamp(70px,14vw,220px)] leading-[0.85] tracking-tighter uppercase text-white mix-blend-difference"
          style={{ y: titleY }}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          {project.title}
        </motion.h2>

        
        <motion.div
          className="absolute bottom-[8vh] right-[5vw] z-10 flex items-center gap-3 mono-font text-[10px] tracking-[0.3em] uppercase text-white/50 group-hover:text-white/90 transition-all duration-500"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <span>VIEW PROJECT</span>
          <span className="inline-block group-hover:translate-x-2 transition-transform duration-300">→</span>
        </motion.div>

        {/* Subtitle */}
        {project.subtitle && (
          <motion.p
            className="absolute bottom-[6vh] left-[5vw] z-10 mono-font text-[9px] tracking-[0.3em] uppercase text-white/40"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            {project.subtitle}
          </motion.p>
        )}
      </section>
    </Link>
  );
}
