import { projects } from "../data/portfolio";
import ProjectGallery from "./ProjectGallery";

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-28 bg-paper dark:bg-ink">
      <div className="mx-auto max-w-6xl px-6">
        <p className="section-eyebrow">03 · Projects</p>
        <h2 className="section-title mt-3 mb-12">Things I&apos;ve built.</h2>

        <div className="grid gap-8">
          {projects.map((project, i) => (
            <article
              key={project.id}
              className="card-surface p-7 sm:p-8 relative overflow-hidden group"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-teal/70 group-hover:w-1.5 transition-all" />

              <div className="flex flex-wrap items-start justify-between gap-3 mb-4 pl-3">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink dark:text-paper">
                  {project.title}
                </h3>
                <span className="font-mono text-[11px] px-2 py-1 rounded-md bg-teal/10 text-teal-dark dark:text-teal">
                  Project {String(i + 1).padStart(2, "0")}
                </span>
              </div>

              <p className="pl-3 text-slate-text dark:text-paper/70 leading-relaxed mb-5 max-w-3xl">
                {project.description}
              </p>

              <div className="pl-3 grid sm:grid-cols-2 gap-x-8 gap-y-5 mb-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-text dark:text-paper/40 mb-2">
                    Key Features
                  </p>
                  <ul className="space-y-1.5">
                    {project.features.map((f) => (
                      <li key={f} className="text-sm text-ink/80 dark:text-paper/70 flex gap-2">
                        <span className="text-teal-dark dark:text-teal mt-1.5">▸</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-text dark:text-paper/40 mb-2">
                    Challenge Solved
                  </p>
                  <p className="text-sm text-ink/80 dark:text-paper/70 leading-relaxed">
                    {project.challenge}
                  </p>
                </div>
              </div>

              <div className="pl-3 flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>

              {project.screenshots && (
                <div className="pl-3">
                  <ProjectGallery images={project.screenshots} title={project.title} />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
