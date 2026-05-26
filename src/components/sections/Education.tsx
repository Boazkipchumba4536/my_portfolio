"use client";

import { motion } from "framer-motion";
import { GraduationCap, BookOpen } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/data/portfolio";

export function Education() {
  return (
    <section id="education" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          label="Education"
          title="Academic Foundation"
          subtitle="Formal training in software engineering principles and practices"
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          whileHover={{ y: -4 }}
          className="max-w-2xl mx-auto glass-strong rounded-2xl p-8 md:p-10 glow-border text-center relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-cyan-500/10 to-transparent rounded-bl-full pointer-events-none" />

          <div className="relative">
            <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 mb-6 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>

            <h3 className="text-2xl md:text-3xl font-bold mb-2">
              {education.institution}
            </h3>
            <p className="text-lg text-cyan-400 font-medium mb-4">
              {education.degree}
            </p>
            <p className="text-muted max-w-md mx-auto leading-relaxed">
              {education.description}
            </p>

            <div className="mt-6 inline-flex items-center gap-2 text-sm text-muted">
              <BookOpen className="w-4 h-4" />
              Software Engineering Program
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
