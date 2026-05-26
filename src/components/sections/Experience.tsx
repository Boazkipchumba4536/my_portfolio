"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { experiences } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          label="Experience"
          title="Professional Journey"
          subtitle="Delivering scalable solutions for international clients"
        />

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-violet-500/50 to-transparent" />

          {experiences.map((exp, index) => (
            <motion.article
              key={`${exp.role}-${index}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-12 md:pl-20 pb-12 last:pb-0"
            >
              <div className="absolute left-2 md:left-6 top-1 w-4 h-4 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 ring-4 ring-background shadow-lg shadow-cyan-500/30" />

              <div className="glass-strong rounded-2xl p-6 md:p-8 hover:glow-border transition-shadow group">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-full bg-cyan-500/10 text-cyan-400 mb-2">
                      {exp.type}
                    </span>
                    <h3 className="text-lg md:text-xl font-bold group-hover:text-cyan-400 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-muted flex items-center gap-1.5 mt-1">
                      <Briefcase className="w-3.5 h-3.5" />
                      {exp.company}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-muted mb-5">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    {exp.period}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-violet-400" />
                    {exp.location}
                  </span>
                </div>

                <ul className="space-y-2.5">
                  {exp.highlights.map((highlight, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-muted leading-relaxed"
                    >
                      <span className="mt-2 w-1 h-1 rounded-full bg-cyan-400 shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
