"use client";

import { Github, Heart, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-bold text-lg">
              <span className="text-gradient">{personalInfo.name}</span>
            </p>
            <p className="text-sm text-muted mt-1">{personalInfo.title}</p>
          </div>

          <div className="flex items-center gap-3">
            {[
              { href: personalInfo.github, icon: Github },
              { href: personalInfo.linkedin, icon: Linkedin },
              { href: `mailto:${personalInfo.email}`, icon: Mail },
            ].map(({ href, icon: Icon }, i) => (
              <a
                key={i}
                href={href}
                target={i < 2 ? "_blank" : undefined}
                rel={i < 2 ? "noopener noreferrer" : undefined}
                aria-label="Social link"
                className="p-2.5 rounded-lg glass hover:glow-border hover:text-cyan-400 transition-all"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          <p className="text-sm text-muted flex items-center gap-1">
            © {year} · Built with
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
            by Boaz
          </p>
        </div>
      </div>
    </footer>
  );
}
