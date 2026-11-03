import { BookOpen, GraduationCap, MapPin } from "lucide-react";
import { education } from "@/lib/data";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section id="education" className="relative overflow-hidden py-28 sm:py-36">
      <div className="pointer-events-none absolute -left-40 top-1/3 h-80 w-80 rounded-full bg-signal/5 blur-[100px]" />
      <div className="section-shell relative">
        <SectionHeading
          eyebrow="Education"
          title="A path shaped by curiosity."
          description="Formal studies and focused programs that continue to shape how I build and learn."
        />

        <div className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
          <div className="relative">
            <div className="absolute bottom-7 left-[6.5rem] top-7 w-px bg-gradient-to-b from-accent/10 via-accent/30 to-signal/10 sm:left-[8.5rem]" />
            <div className="space-y-5">
              {education.map((item, i) => (
                <Reveal key={item.school + item.period} delay={i * 0.07} y={18}>
                  <article className="group relative grid grid-cols-[5.5rem_minmax(0,1fr)] items-start gap-4 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-6">
                    <div className="pt-5 text-right">
                      <span className="font-mono text-[11px] font-medium tracking-tight text-paper-dim sm:text-xs">{item.period}</span>
                    </div>

                    <div className="relative rounded-2xl border border-line bg-ink-soft/80 p-5 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-accent-dim group-hover:bg-ink group-hover:shadow-[0_14px_38px_rgba(22,22,28,0.07)] sm:p-6">
                      <span className="absolute -left-[1.79rem] top-6 z-10 flex h-3 w-3 items-center justify-center rounded-full border-[3px] border-ink bg-accent-soft ring-4 ring-ink sm:-left-[2.29rem]">
                        <span className="h-1 w-1 rounded-full bg-white" />
                      </span>
                      <div className="flex items-start gap-4">
                        <span className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ink text-accent-soft sm:flex">
                          {item.focus ? <BookOpen size={18} strokeWidth={1.7} /> : <GraduationCap size={19} strokeWidth={1.7} />}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <h3 className="font-display text-base font-semibold tracking-tight text-paper sm:text-lg">{item.school}</h3>
                          </div>
                          {item.focus && <p className="mt-1.5 text-sm leading-relaxed text-accent-soft">{item.focus}</p>}
                          <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-paper-faint">
                            <MapPin size={13} strokeWidth={1.8} aria-hidden="true" /> {item.location}
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.18} y={18} className="lg:pt-7">
            <aside className="relative overflow-hidden rounded-[1.5rem] bg-paper p-7 text-ink dark:bg-[#16161c] dark:text-white sm:p-8 lg:sticky lg:top-28">
              <div className="absolute -right-12 -top-14 h-44 w-44 rounded-full border border-white/10" />
              <div className="absolute -right-5 -top-7 h-28 w-28 rounded-full border border-white/10" />
              <div className="relative">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-teal-200">
                  <BookOpen size={20} strokeWidth={1.7} aria-hidden="true" />
                </span>
                <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.22em] text-white/50">Learning, in motion</p>
                <p className="mt-3 font-display text-2xl font-medium leading-snug tracking-tight text-white">Growing through both classrooms and hands-on practice.</p>
                <div className="mt-8 flex items-center gap-3 border-t border-white/15 pt-5">
                  <span className="font-display text-3xl font-semibold text-white">0{education.length}</span>
                  <span className="max-w-[8rem] text-xs leading-relaxed text-white/55">schools and focused learning programs</span>
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
