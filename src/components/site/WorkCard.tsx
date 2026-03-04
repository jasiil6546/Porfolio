"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Project } from "@/data/site";

type WorkCardProps = {
  project: Project;
};

export function WorkCard({ project }: WorkCardProps) {
  return (
    <motion.div
      className="work-card"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
    >
      <Link href={`/works/${project.slug}`} className="work-link">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 900px) 88vw, 74vw"
        />
        <div className="work-meta">
          <p>{project.category}</p>
          <h4>{project.title}</h4>
        </div>
      </Link>
    </motion.div>
  );
}
