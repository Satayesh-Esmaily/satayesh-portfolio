import { award, languages, volunteer } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Award as AwardIcon, ArrowUpRight, CalendarDays, Globe2, HandHeart, MapPin } from "lucide-react";

export function Recognition() {
  const progress = Math.round((award.score / award.maxScore) * 100);

  return (
    <section id="recognition" className="relative py-28 sm:py-36">
      <div className="section-shell">
        <SectionHeading eyebrow="Awards & Involvement" title="Beyond the code editor." />

        <div className="mt-16 grid gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Award — credential feature */}
          <Reveal className="lg:col-span-5">
            <div className="group relative flex h-full min-h-[290px] flex-col justify-between overflow-hidden rounded-[1.6rem] bg-paper p-7 text-ink shadow-[0_18px_55px_rgba(22,22,28,0.14)] dark:bg-[#16161c] dark:text-white sm:p-9">
              <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -right-5 -top-9 h-44 w-44 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute bottom-0 right-0 h-44 w-44 bg-gradient-to-tl from-indigo-500/20 to-transparent blur-2xl" />

              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-white/45">Language proficiency · {award.year}</span>
                  <h3 className="mt-3 font-display text-xl font-medium tracking-tight text-white sm:text-2xl">{award.title}</h3>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-amber-200 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
                  <AwardIcon size={22} strokeWidth={1.6} aria-hidden="true" />
                </span>
              </div>

              <div className="relative mt-10">
                <div className="flex items-end justify-between gap-4">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-6xl font-semibold leading-none tracking-[-0.07em] text-white sm:text-7xl">
                      <AnimatedCounter value={award.score} />
                    </span>
                    <span className="font-mono text-sm text-white/40">/ {award.maxScore}</span>
                  </div>
                  <span className="mb-1 inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-white/70">
                    {progress}% <ArrowUpRight size={12} aria-hidden="true" />
                  </span>
                </div>
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-indigo-400 via-violet-300 to-teal-200" style={{ width: `${progress}%` }} />
                </div>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">Official test score</p>
              </div>
            </div>
          </Reveal>

          {/* Volunteer */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="group relative flex h-full min-h-[290px] flex-col justify-between overflow-hidden rounded-[1.6rem] border border-line bg-ink p-7 transition-shadow duration-300 hover:shadow-[0_18px_48px_rgba(22,22,28,0.08)] sm:p-9">
              <div className="absolute bottom-0 left-0 top-0 w-1 bg-gradient-to-b from-teal-400 via-accent/60 to-transparent" />
              <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-signal/5 blur-3xl transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative">
                <div className="flex items-center justify-between gap-4">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-paper-faint">
                    <HandHeart size={15} className="text-signal" aria-hidden="true" /> Volunteer Experience
                  </span>
                  <span className="font-mono text-[10px] text-paper-faint">{volunteer.period}</span>
                </div>
                <h3 className="mt-8 max-w-xl font-display text-2xl font-semibold leading-tight tracking-tight text-paper sm:text-3xl">{volunteer.role}</h3>
                <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-accent-soft">
                  <span>{volunteer.organization}</span><span className="text-line">/</span>
                  <span className="inline-flex items-center gap-1.5 text-paper-dim"><MapPin size={13} aria-hidden="true" />{volunteer.location}</span>
                </p>
                <p className="mt-5 max-w-xl text-sm leading-7 text-paper-dim">{volunteer.description}</p>
              </div>
              <div className="relative mt-7 flex items-center gap-2 border-t border-line pt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-paper-faint">
                <CalendarDays size={13} className="text-signal" aria-hidden="true" /> Community involvement
              </div>
            </div>
          </Reveal>

          {/* Languages */}
          <Reveal delay={0.14} className="lg:col-span-12">
            <div className="relative overflow-hidden rounded-[1.6rem] border border-line bg-ink-soft p-6 sm:p-8">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ink text-accent-soft">
                    <Globe2 size={21} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div>
                    <span className="eyebrow">Languages</span>
                    <p className="mt-1 text-xs text-paper-faint">Communication across cultures</p>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 md:min-w-[min(100%,34rem)]">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="flex items-center justify-between gap-5 rounded-xl border border-line bg-ink/70 px-5 py-4 transition-colors duration-200 hover:border-accent-dim hover:bg-ink"
                  >
                    <span className="font-display text-base font-medium text-paper">{lang.name}</span>
                    <span className="rounded-full bg-ink-soft px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-paper-dim">{lang.level}</span>
                  </div>
                ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
