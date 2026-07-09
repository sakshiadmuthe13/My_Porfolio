import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-paper/70 py-12 border-t border-ink-line">
      <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-display font-semibold text-paper mb-1">{profile.name}</p>
          <p className="text-sm max-w-sm">
            Thanks for stopping by. Always open to a conversation about code,
            products, or the next opportunity.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="p-2.5 rounded-lg border border-ink-line hover:border-teal hover:text-teal transition-colors"
          >
            <Github size={16} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="p-2.5 rounded-lg border border-ink-line hover:border-teal hover:text-teal transition-colors"
          >
            <Linkedin size={16} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send an email"
            className="p-2.5 rounded-lg border border-ink-line hover:border-teal hover:text-teal transition-colors"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 mt-8 pt-6 border-t border-ink-line/60 text-center sm:text-left">
        <p className="font-mono text-xs text-paper/40">
          © {year} {profile.name}. Built with React &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
