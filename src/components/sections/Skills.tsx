"use client";

import { motion } from "framer-motion";
import { Bot, Code2, FlaskConical, Sparkles, Wrench, ArrowUpRight } from "lucide-react";
import { skillGroups } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AmbientBlobs } from "@/components/ui/AmbientBlobs";
import { SkillsScene } from "@/components/three/SkillsScene";

const groupMeta = [
  { icon: Code2, subtitle: "Interfaces & development", tone: "from-indigo-500/10" },
  { icon: FlaskConical, subtitle: "Quality & reliability", tone: "from-teal-500/10" },
  { icon: Wrench, subtitle: "Everyday toolkit", tone: "from-amber-500/10" },
  { icon: Bot, subtitle: "Robotics & interactive projects", tone: "from-rose-500/10" },
  { icon: Sparkles, subtitle: "How I work", tone: "from-violet-500/10" },
];

export function Skills() {
  return (
    <section id="skills" className="relative isolate overflow-hidden bg-ink-soft py-28 sm:py-36">
      <AmbientBlobs variant="mixed" />
      <SkillsScene />
      <div className="section-shell relative z-10">
        <SectionHeading
          eyebrow="Skills"
          title="A working map of the tools I reach for."
          description="Grouped by how they're actually used — not ranked by arbitrary percentages."
        />

        <div className="mt-14 grid items-stretch gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-12 lg:gap-5">
          {skillGroups.map((group, groupIndex) => (
            <Reveal
              key={group.id}
              delay={groupIndex * 0.06}
              y={22}
              className={groupIndex === 0 ? "sm:col-span-2 lg:col-span-7" : groupIndex === 3 ? "lg:col-span-7" : groupIndex === 4 ? "lg:col-span-12" : "lg:col-span-5"}
            >
              {(() => {
                const meta = groupMeta[groupIndex];
                if (!meta) return null;

                const Icon = meta.icon;
                return (
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ type: "spring", stiffness: 300, damping: 26 }}
                className="group relative flex h-full min-h-[220px] flex-col overflow-hidden rounded-[1.4rem] border border-line/80 bg-ink/95 p-6 shadow-[0_8px_30px_rgba(22,22,28,0.045)] transition-[border-color,box-shadow] duration-300 hover:border-accent-dim hover:shadow-[0_18px_48px_rgba(22,22,28,0.09)] sm:p-7"
              >
                <div className={`pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${meta.tone} to-transparent opacity-70 blur-2xl transition-opacity duration-500 group-hover:opacity-100`} />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-ink-soft text-accent-soft transition-colors duration-300 group-hover:border-accent-dim group-hover:bg-ink">
                      <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper-faint">0{groupIndex + 1} <span className="mx-1.5 text-accent-dim">/</span> {meta.subtitle}</p>
                      <h3 className="mt-1.5 font-display text-lg font-semibold tracking-tight text-paper sm:text-xl">{group.label}</h3>
                    </div>
                  </div>
                  <span className="mt-1 flex shrink-0 items-center gap-1 font-mono text-[10px] text-paper-faint">
                    {String(group.items.length).padStart(2, "0")} <ArrowUpRight size={13} className="text-paper-faint/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
                <div className="relative mt-6 flex flex-wrap gap-2 border-t border-line/80 pt-5">
                  {group.items.map((item, i) => (
                    <motion.span
                      key={item}
                      initial={{ opacity: 0, y: 5 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.3, delay: Math.min(i * 0.025, 0.2), ease: [0.16, 1, 0.3, 1] }}
                      className="rounded-full border border-line bg-ink-soft/80 px-3 py-1.5 text-[11px] font-medium leading-tight text-paper-dim transition-colors duration-200 hover:border-accent-dim hover:bg-ink hover:text-accent-soft sm:text-xs"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
                );
              })()}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
