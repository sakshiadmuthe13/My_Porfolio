import { FileText, Download } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Resume() {
  return (
    <section id="resume" className="relative py-24 sm:py-28 bg-paper-soft dark:bg-ink-soft/40">
      <div className="mx-auto max-w-6xl px-6">
        <p className="section-eyebrow">05 · Resume</p>
        <h2 className="section-title mt-3 mb-12">Want the full picture?</h2>

        <div className="card-surface p-8 sm:p-10 flex flex-col sm:flex-row items-center gap-8 sm:gap-10 bg-gradient-to-br from-transparent to-teal/[0.03]">
          <div className="shrink-0 p-5 rounded-2xl bg-teal/10 text-teal-dark dark:text-teal">
            <FileText size={40} strokeWidth={1.5} />
          </div>
          <div className="flex-1 text-center sm:text-left">
            <h3 className="font-display text-xl font-semibold text-ink dark:text-paper mb-2">
              {profile.name} — Resume
            </h3>
            <p className="text-slate-text dark:text-paper/60 text-sm max-w-md">
              A one-page summary of my education, skills, projects, and experience —
              ready to download and share with your team.
            </p>
          </div>
          <a
            href={profile.resumeFile}
            download
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal text-ink font-semibold text-sm hover:bg-teal-dark hover:text-white transition-colors shrink-0"
          >
            <Download size={17} /> Download PDF
          </a>
        </div>
      </div>
    </section>
  );
}
