"use client";

import dynamic from "next/dynamic";
import { identityTags, profile } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CodeWindow } from "@/components/ui/CodeWindow";

const IdentityOrb = dynamic(() => import("@/components/three/IdentityOrb").then((m) => m.IdentityOrb), {
  ssr: false,
});

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="section-shell grid min-w-0 grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-stretch lg:gap-16">
        <div className="flex min-w-0 h-full flex-col">
          <SectionHeading eyebrow="About" title="Building with intention, not just syntax." />
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-paper-dim sm:text-lg">
              {profile.summary}
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap gap-2">
              {identityTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line px-4 py-1.5 font-mono text-xs text-paper-dim transition-colors hover:border-accent-dim hover:text-accent-soft"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.32} className="mt-16 lg:mt-auto lg:pt-16">
            <div className="border-t border-line pt-6">
              <div className="mb-5 flex items-center justify-between gap-4">
                <p className="eyebrow">Working principles</p>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-faint">01—03</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { number: "01", title: "Build", text: "Clear interfaces with thoughtful details." },
                  { number: "02", title: "Learn", text: "Growing through React, Python, and robotics." },
                  { number: "03", title: "Improve", text: "Testing, debugging, and refining the experience." },
                ].map((principle) => (
                  <div key={principle.number} className="rounded-2xl border border-line bg-ink-soft/60 p-4">
                    <span className="font-mono text-[10px] text-accent-soft">{principle.number}</span>
                    <h3 className="mt-5 font-display text-base font-semibold text-paper">{principle.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-paper-dim">{principle.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <div className="min-w-0 flex flex-col gap-6">
          <Reveal delay={0.18}>
            <IdentityOrb />
          </Reveal>
          <Reveal delay={0.26} className="flex min-w-0 justify-center lg:justify-end">
            <CodeWindow />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
