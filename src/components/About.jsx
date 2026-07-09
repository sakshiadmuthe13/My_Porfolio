import { CheckCircle2 } from "lucide-react";
import { about } from "../data/portfolio";

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28 bg-paper dark:bg-ink">
      <div className="mx-auto max-w-6xl px-6">
        <p className="section-eyebrow">01 · About</p>
        <h2 className="section-title mt-3 mb-12">A developer who likes finishing what she starts.</h2>

        <div className="grid lg:grid-cols-[1.4fr_0.6fr] gap-12">
          <div>
            <p className="text-slate-text dark:text-paper/70 leading-relaxed text-[15px] sm:text-base mb-6">
              {about.intro}
            </p>
            <ul className="space-y-4">
              {about.bullets.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <CheckCircle2
                    size={19}
                    className="shrink-0 mt-0.5 text-teal-dark dark:text-teal"
                  />
                  <span className="text-slate-text dark:text-paper/70 leading-relaxed text-[15px] sm:text-base">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            {about.highlights.map((h) => (
              <div key={h.label} className="card-surface p-5">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-text dark:text-paper/50 mb-1">
                  {h.label}
                </p>
                <p className="font-display text-xl font-semibold text-ink dark:text-paper">{h.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
