"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Code2, Cpu, Database, Zap } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutContent } from "@/data/portfolio";

const icons = [Code2, Database, Cpu, Zap];

export function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          label="About Me"
          title="Building Systems That Scale"
          subtitle="Backend engineer passionate about reliable, impactful software"
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            {aboutContent.paragraphs.map((paragraph, i) => (
              <p key={i} className="text-muted leading-relaxed text-base md:text-lg">
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-strong rounded-2xl p-8 glow-border"
          >
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              Core Strengths
            </h3>
            <ul className="space-y-4">
              {aboutContent.highlights.map((highlight, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <motion.li
                    key={highlight}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-3 group"
                  >
                    <div className="p-2 rounded-lg bg-cyan-500/10 group-hover:bg-cyan-500/20 transition-colors">
                      <Icon className="w-4 h-4 text-cyan-400" />
                    </div>
                    <span className="font-medium">{highlight}</span>
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 ml-auto opacity-60" />
                  </motion.li>
                );
              })}
            </ul>

            <div className="mt-8 pt-6 border-t border-border grid grid-cols-3 gap-4 text-center">
              {[
                { value: "2+", label: "Years Exp." },
                { value: "10+", label: "Technologies" },
                { value: "5+", label: "Projects" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-gradient">{stat.value}</div>
                  <div className="text-xs text-muted mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
