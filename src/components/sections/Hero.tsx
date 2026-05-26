"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { personalInfo } from "@/data/portfolio";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center section-padding pt-28 overflow-hidden"
    >
      {/* Gradient orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-violet-500/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="section-container relative z-10 w-full">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-muted">
              {personalInfo.experience} experience · Available{" "}
              {personalInfo.availability}
            </span>
            <span className="hidden sm:inline text-muted">·</span>
            <span className="hidden sm:inline-flex items-center gap-1 text-muted">
              <MapPin className="w-3.5 h-3.5" />
              {personalInfo.location}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4"
          >
            Hi, I&apos;m{" "}
            <span className="text-gradient block sm:inline mt-1 sm:mt-0">
              {personalInfo.name}
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="text-xl sm:text-2xl md:text-3xl font-semibold text-foreground/90 mb-6"
          >
            {personalInfo.title}
          </motion.p>

          <motion.p
            variants={item}
            className="text-base sm:text-lg text-muted max-w-2xl mx-auto leading-relaxed mb-10"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.div
            variants={item}
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-lg hover:shadow-cyan-500/30 transition-all hover:-translate-y-0.5"
            >
              View Projects
            </a>
            <a
              href={personalInfo.cvPath}
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold glass hover:glow-border transition-all hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold border border-border hover:bg-white/5 transition-all hover:-translate-y-0.5"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="flex items-center justify-center gap-4"
          >
            {[
              {
                href: personalInfo.github,
                icon: Github,
                label: "GitHub",
              },
              {
                href: personalInfo.linkedin,
                icon: Linkedin,
                label: "LinkedIn",
              },
              {
                href: `mailto:${personalInfo.email}`,
                icon: Mail,
                label: "Email",
              },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={label !== "Email" ? "_blank" : undefined}
                rel={label !== "Email" ? "noopener noreferrer" : undefined}
                aria-label={label}
                className="p-3 rounded-xl glass hover:glow-border hover:text-cyan-400 transition-all hover:-translate-y-1"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted hover:text-cyan-400 transition-colors"
          aria-label="Scroll to about"
        >
          <span className="text-xs tracking-widest uppercase">Explore</span>
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}
