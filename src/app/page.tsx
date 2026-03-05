"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Header } from "@/components/site/Header";
import { HonorsBadge } from "@/components/site/HonorsBadge";
import { projects } from "@/data/site";
import { useRef } from "react";
import { ProjectBlock } from "@/components/site/ProjectBlock";
import { Footer } from "@/components/site/Footer";

// ── About section: paragraph + line-by-line scroll reveal ────────────────────
function AboutSection() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  // Each line reveals as you scroll — one-by-one, triggered by scroll position
  const op0 = useTransform(scrollYProgress, [0.00, 0.14], [0, 1]);
  const y0  = useTransform(scrollYProgress, [0.00, 0.14], [40, 0]);

  const op1 = useTransform(scrollYProgress, [0.14, 0.28], [0, 1]);
  const y1  = useTransform(scrollYProgress, [0.14, 0.28], [40, 0]);

  const op2 = useTransform(scrollYProgress, [0.28, 0.42], [0, 1]);
  const y2  = useTransform(scrollYProgress, [0.28, 0.42], [40, 0]);

  const op3 = useTransform(scrollYProgress, [0.42, 0.56], [0, 1]);
  const y3  = useTransform(scrollYProgress, [0.42, 0.56], [40, 0]);

  const op4 = useTransform(scrollYProgress, [0.56, 0.70], [0, 1]);
  const y4  = useTransform(scrollYProgress, [0.56, 0.70], [40, 0]);

  const op5 = useTransform(scrollYProgress, [0.70, 0.84], [0, 1]);
  const y5  = useTransform(scrollYProgress, [0.70, 0.84], [40, 0]);

  const opBtn = useTransform(scrollYProgress, [0.84, 1.0], [0, 1]);
  const yBtn  = useTransform(scrollYProgress, [0.84, 1.0], [20, 0]);

  const lines = [
    { op: op0, y: y0, el: <>MOHAMMED JASIL IS AN AWARD-WINNING</> },
    { op: op1, y: y1, el: <>FULL-STACK DEVELOPER 🤘</> },
    { op: op2, y: y2, el: <>BASED IN KERALAM, WHO BUILDS</> },
    { op: op3, y: y3, el: <>BADASS WEBSITES FOR <span className="text-[#f62a99]">AMBITIOUS BRANDS</span> AND</> },
    { op: op4, y: y4, el: <>IS PASSIONATE ABOUT CREATING</> },
    { op: op5, y: y5, el: <><span className="text-[#f62a99]">IMMERSIVE VISUAL EXPERIENCES.</span></> },
  ];

  return (
    <section
      ref={ref}
      className="relative bg-black"
      style={{ minHeight: "250vh" }}
    >
      {/* Sticky container — text stays centered on screen while scroll moves */}
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center px-6 z-10">
        <div
          className="text-center"
          style={{ maxWidth: "min(820px, 85vw)" }}
        >
          {lines.map((line, i) => (
            <motion.p
              key={i}
              className="vc-font text-white"
              style={{
                opacity: line.op,
                y: line.y,
                fontSize: "clamp(22px, 3.2vw, 52px)",
                lineHeight: 1.1,
                marginBottom: "0.08em",
              }}
            >
              {line.el}
            </motion.p>
          ))}

          
          <motion.div
            className="mt-8 flex justify-center"
            style={{ opacity: opBtn, y: yBtn }}
          >
            <Link
              href="/works"
              className="inline-flex items-center gap-3 border border-white/30 px-6 py-3 mono-font text-[11px] uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 group"
            >
              <span className="w-6 h-6 bg-[#f62a99] flex items-center justify-center text-white text-xs group-hover:bg-black transition-colors duration-300">
                →
              </span>
              EXPLORE NOW
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const portraitY   = useTransform(heroScroll, [0, 1], [0, -80]);
  const fadeOpacity = useTransform(heroScroll, [0, 1], [0, 0.5]);
  const textOpacity = useTransform(heroScroll, [0, 0.5], [1, 0]);

  return (
    <main className="main-wrapper">
      <Header />
      <HonorsBadge />

   
      <section
        ref={heroRef}
        className="relative overflow-hidden"
        style={{ width: "100vw", height: "100vh", backgroundColor: "#CC0000" }}
      >
        <motion.div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{ y: portraitY }}
        >
          <Image
            src="https://framerusercontent.com/images/Ip2rkA6p6IG4vRPUA4puyhk4sE.png"
            alt="Sun Hung"
            fill
            unoptimized
            priority
            style={{ objectFit: "cover", objectPosition: "center bottom" }}
          />
        </motion.div>

        <motion.div
          className="absolute inset-0 z-[2] bg-black pointer-events-none"
          style={{ opacity: fadeOpacity }}
        />

        <motion.div
          className="absolute inset-0 z-[3] pointer-events-none text-white"
          style={{ opacity: textOpacity }}
        >
          <div className="absolute top-[5vh] left-[57%] flex gap-[16vw] mono-font text-[11px] tracking-normal uppercase leading-snug">
            <div>UIUX DESIGNER<br />WEBSITE DESIGNER</div>
            <div>PROGRESS ISN&apos;T A GOAL<br />IT&apos;S A CONSTANT</div>
          </div>

          <div className="absolute bottom-[5vh] left-[3vw]">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="text-2xl"
            >
              ↓
            </motion.div>
          </div>

          <div className="absolute bottom-[5vh] left-[57%] flex gap-[14vw] mono-font text-[11px] uppercase tracking-normal leading-snug">
            <div>
              <span className="opacity-40 block mb-3">WHAT I DO</span>
              UIUX DESIGNER<br />HEAD OF DESIGN<br />COACHING/TEACHER<br />DESIGN CONSULTANT<br />HEAD OF FACULTY (PAST)
            </div>
            <div>
              <span className="opacity-40 block mb-3">EXPERTISE</span>
              WEBSITE DESIGN<br />UIUX DESIGN<br />DESIGN SYSTEM<br />BRANDING DESIGN<br />TEACHING/TRAINING
            </div>
          </div>
        </motion.div>
      </section>

   
      <AboutSection />

    
      <section id="works">
        {projects.map((project) => (
          <ProjectBlock key={project.slug} project={project} />
        ))}
      </section>

   
      <Footer />
    </main>
  );
}
