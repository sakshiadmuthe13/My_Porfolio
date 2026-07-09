import {
  Code2,
  LayoutTemplate,
  Server,
  Database,
  Wrench,
  Sparkles,
} from "lucide-react";
import { skills } from "../data/portfolio";

const icons = {
  "Programming Languages": Code2,
  Frontend: LayoutTemplate,
  Backend: Server,
  Database: Database,
  "Tools & Version Control": Wrench,
  "Currently Learning": Sparkles,
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28 bg-paper-soft dark:bg-ink-soft/40">
      <div className="mx-auto max-w-6xl px-6">
        <p className="section-eyebrow">02 · Skills</p>
        <h2 className="section-title mt-3 mb-12">Tools I Use.</h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((group) => {
            const Icon = icons[group.category] ?? Code2;
            const isLearning = group.category === "Currently Learning";
            return (
              <div
                key={group.category}
                className={`card-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                  isLearning ? "border-dashed border-amber/50" : ""
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className={`p-2 rounded-lg ${
                      isLearning
                        ? "bg-amber/10 text-amber-dark"
                        : "bg-teal/10 text-teal-dark dark:text-teal"
                    }`}
                  >
                    <Icon size={18} />
                  </span>
                  <h3 className="font-display font-semibold text-ink dark:text-paper">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
