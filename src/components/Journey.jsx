import { Briefcase, GraduationCap, Calendar } from "lucide-react";
import { experience, education } from "../data/portfolio";

// Merge experience and education into one reverse-chronological log,
// styled like a git commit history — a structural device that fits
// naturally with a developer's identity and genuinely reflects order.
const entries = [
  ...experience.map((e) => ({ ...e, kind: "experience" })),
  ...education.map((e) => ({ ...e, kind: "education" })),
];

export default function Journey() {
  return (
    <section id="journey" className="relative py-24 sm:py-28 bg-paper-soft dark:bg-ink-soft/40">
      <div className="mx-auto max-w-6xl px-6">
        <p className="section-eyebrow">04 · Journey</p>
        <h2 className="section-title mt-3 mb-3">git log --author=&quot;Sakshi&quot;</h2>
        <p className="text-slate-text dark:text-paper/60 mb-12 max-w-xl text-sm">
          Education and experience, in the order they happened.
        </p>

        <div className="relative pl-8 sm:pl-10">
          <div className="absolute left-[9px] sm:left-[11px] top-2 bottom-2 w-px bg-paper-line dark:bg-ink-line" />

          <div className="space-y-10">
            {entries.map((entry) => {
              const Icon = entry.kind === "experience" ? Briefcase : GraduationCap;
              return (
                <div key={entry.id} className="relative">
                  <span className="absolute -left-8 sm:-left-10 top-1 flex items-center justify-center w-5 h-5 rounded-full bg-teal border-4 border-paper-soft dark:border-ink-soft">
                    <span className="sr-only">commit</span>
                  </span>

                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-text dark:text-paper/50 mb-1.5">
                    <Calendar size={13} className="text-teal-dark dark:text-teal" />
                    <span>{entry.period}</span>
                  </div>

                  <div className="card-surface p-5 sm:p-6">
                    <div className="flex items-start gap-3 mb-2">
                      <span className="p-1.5 rounded-md bg-teal/10 text-teal-dark dark:text-teal mt-0.5">
                        <Icon size={15} />
                      </span>
                      <div>
                        {entry.kind === "experience" ? (
                          <>
                            <p className="font-mono text-[13px] text-ink/60 dark:text-paper/50 mb-0.5">
                              {entry.message}
                            </p>
                            <h3 className="font-display font-semibold text-ink dark:text-paper">
                              {entry.role}
                            </h3>
                            <p className="text-sm text-slate-text dark:text-paper/60">{entry.org}</p>
                          </>
                        ) : (
                          <>
                            <h3 className="font-display font-semibold text-ink dark:text-paper">
                              {entry.degree}
                            </h3>
                            <p className="text-sm text-slate-text dark:text-paper/60">{entry.school}</p>
                            <p className="font-mono text-xs text-teal-dark dark:text-teal mt-1">
                              {entry.detail}
                            </p>
                          </>
                        )}
                      </div>
                    </div>

                    {entry.points && (
                      <ul className="mt-3 space-y-1.5 pl-9">
                        {entry.points.map((p) => (
                          <li key={p} className="text-sm text-ink/80 dark:text-paper/70 flex gap-2">
                            <span className="text-teal-dark dark:text-teal mt-1.5">▸</span>
                            <span>{p}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
