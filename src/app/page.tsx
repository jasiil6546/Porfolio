"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Header } from "@/components/site/Header";
import { HonorsBadge } from "@/components/site/HonorsBadge";
import { projects } from "@/data/site";
import { useRef } from "react";
import { ProjectBlock } from "@/components/site/ProjectBlock";
import { Footer } from "@/components/site/Footer";

// ── Photo item component (each one has its own scroll hook correctly) ────────
type PhotoItemProps = {
  src: string;
  width: number;
  height: number;
  left: string;
  startTop: string; // initial top offset (vh units, as a string like "100vh")
  endY: string;     // end translateY (negative, e.g. "-150vh")
  scrollProgress: ReturnType<typeof useScroll>["scrollYProgress"];
};

function FloatingPhoto({ src, width, height, left, startTop, endY, scrollProgress }: PhotoItemProps) {
  const y = useTransform(scrollProgress, [0, 1], [startTop, endY]);

  return (
    <motion.div
      className="absolute z-20 overflow-hidden"
      style={{ width, height, left, top: 0, y }}
    >
      <Image src={src} alt="" fill unoptimized style={{ objectFit: "cover" }} />
    </motion.div>
  );
}

// ── Photo data — positions match sunhung.net scroll layout ───────────────────
const photos = [
  { src: "https://framerusercontent.com/images/3c0OvFuVZ0vBCDGF9mHBklFrfhA.jpg", w: 260, h: 340, left: "5%",  start: "110vh", end: "-100vh" },
  { src: "https://framerusercontent.com/images/5axFW9pOg8aopQ5BT7J8hFlCMew.jpg", w: 230, h: 300, left: "60%", start: "130vh", end: "-130vh" },
  { src: "https://framerusercontent.com/images/YzJnfVqsxc8UguRjPEvxgwI1og.jpg",  w: 200, h: 260, left: "78%", start: "160vh", end: "-80vh"  },
  { src: "https://framerusercontent.com/images/fnz5j97kzMQnr9M7Q4hkFNzASZ0.jpg", w: 240, h: 320, left: "25%", start: "180vh", end: "-120vh" },
];

// ── About / Identity section ─────────────────────────────────────────────────
function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={sectionRef} className="relative bg-black" style={{ minHeight: "300vh" }}>

      {/* Sticky centered text — stays locked while images fly past */}
      <div className="sticky top-0 h-screen flex items-center justify-center z-10 pointer-events-none">
        <h2
          className="vc-font text-center text-white leading-[0.88] select-none"
          style={{ fontSize: "clamp(52px, 10.5vw, 170px)", letterSpacing: "-0.02em" }}
        >
          FULL-STACK DEVELOPER.
          <br />
          WEB DESIGNER.
          <br />
          AND
          <br />
          UIUX DESIGNER.
          <br />
          (BASE IN KERALAM)
        </h2>
      </div>

      {/* Floating photos that scroll upward over the text */}
      {photos.map((p, i) => (
        <FloatingPhoto
          key={i}
          src={p.src}
          width={p.w}
          height={p.h}
          left={p.left}
          startTop={p.start}
          endY={p.end}
          scrollProgress={scrollYProgress}
        />
      ))}
    </section>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const portraitY     = useTransform(heroScroll, [0, 1], [0, -80]);
  const fadeOpacity   = useTransform(heroScroll, [0, 1], [0, 0.5]);
  const textOpacity   = useTransform(heroScroll, [0, 0.5], [1, 0]);

  return (
    <main className="main-wrapper">
      <Header />
      <HonorsBadge />

      {/* ── HERO ─────────────────────────────────────────────────────────
          Solid red + portrait PNG only (no extra bg photo — matching original).
          The portrait image already includes the "BIG RUN" text baked-in.
      */}
      <section
        ref={heroRef}
        className="relative overflow-hidden"
        style={{ width: "100vw", height: "100vh", backgroundColor: "#CC0000" }}
      >
        {/* Portrait PNG scrolls up on scroll */}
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
 
    
        <motion.div className="absolute inset-0 z-[2] bg-black pointer-events-none" style={{ opacity: fadeOpacity }} />

       
        <motion.div className="absolute inset-0 z-[3] pointer-events-none text-white" style={{ opacity: textOpacity }}>
          {/* Top right info */}
          <div className="absolute top-[5vh] left-[57%] flex gap-[16vw] mono-font text-[11px] tracking-normal uppercase leading-snug">
            <div>UIUX DESIGNER<br />WEBSITE DESIGNER</div>
            <div>PROGRESS ISN&apos;T A GOAL<br />IT&apos;S A CONSTANT</div>
          </div>

          {/* Scroll arrow */}
          <div className="absolute bottom-[5vh] left-[3vw]">
            <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }} className="text-2xl">
              ↓
            </motion.div>
          </div>

          {/* Bottom right lists */}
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
