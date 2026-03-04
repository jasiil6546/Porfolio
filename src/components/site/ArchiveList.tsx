"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useState, useRef } from "react";
import Image from "next/image";
import { Project } from "@/data/site";

export function ArchiveList({ projects }: { projects: Project[] }) {
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const floatX = useSpring(mouseX, springConfig);
  const floatY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
  };

  return (
    <div className="w-full mt-20" onMouseMove={handleMouseMove}>
      <div className="hidden md:grid grid-cols-12 border-b border-white/10 pb-4 text-[10px] mono-font opacity-40 uppercase tracking-widest">
        <div className="col-span-1">YEAR</div>
        <div className="col-span-6">PROJECTS</div>
        <div className="col-span-5 text-right">SERVICE</div>
      </div>

      <div className="flex flex-col">
        {projects.map((project) => (
          <div
            key={project.slug}
            className="grid grid-cols-12 border-b border-white/10 py-8 items-center cursor-pointer group transition-colors hover:bg-white/5"
            onMouseEnter={() => setHoveredProject(project)}
            onMouseLeave={() => setHoveredProject(null)}
          >
            <div className="col-span-1 text-sm mono-font opacity-60">
              {project.year || "2024"}
            </div>
            <div className="col-span-11 md:col-span-6">
              <h3 className="text-4xl md:text-6xl vc-font group-hover:italic transition-all">
                {project.title}
              </h3>
            </div>
            <div className="hidden md:block col-span-5 text-right text-xs mono-font opacity-60">
              {project.category}
            </div>
          </div>
        ))}
      </div>

      {/* Hover Image Preview */}
      <motion.div
        className="fixed top-0 left-0 w-[400px] h-[250px] z-[50] pointer-events-none overflow-hidden rounded-sm"
        style={{
          x: floatX,
          y: floatY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: hoveredProject ? 1 : 0,
          scale: hoveredProject ? 1 : 0.8,
        }}
        transition={{ opacity: { duration: 0.2 } }}
      >
        {hoveredProject && (
          <Image
            src={hoveredProject.image}
            alt={hoveredProject.title}
            fill
            className="object-cover"
          />
        )}
      </motion.div>
    </div>
  );
}
