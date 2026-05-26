"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications } from "@/data/portfolio";

export function Certifications() {
  return (
    <section id="certifications" className="section-padding relative">
      <div className="section-container">
        <SectionHeading
          label="Achievements"
          title="Certifications & Awards"
          subtitle="Recognition of technical skills and professional growth"
        />

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass-strong rounded-2xl p-6 md:p-8 relative overflow-hidden group hover:glow-border transition-all"
              >
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-amber-500/20 to-transparent rounded-full blur-2xl group-hover:opacity-100 opacity-50 transition-opacity" />

                <div className="relative flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg shadow-amber-500/20">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-amber-400 tracking-wider">
                      {cert.year}
                    </span>
                    <h3 className="text-lg font-bold mt-1 mb-1 group-hover:text-amber-400 transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-muted">{cert.issuer}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
