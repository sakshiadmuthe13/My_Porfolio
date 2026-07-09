import { Mail, Phone, MapPin, Linkedin, Github } from "lucide-react";
import { profile } from "../data/portfolio";

export default function Contact() {
  const infoItems = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    { icon: MapPin, label: "Location", value: profile.location, href: null },
    { icon: Linkedin, label: "LinkedIn", value: "sakshi-admuthe", href: profile.linkedin },
    { icon: Github, label: "GitHub", value: "sakshiadmuthe13", href: profile.github },
  ];

  return (
    <section id="contact" className="relative py-24 sm:py-28 bg-paper dark:bg-ink">
      <div className="mx-auto max-w-6xl px-6">
        <p className="section-eyebrow">06 · Contact</p>
        <h2 className="section-title mt-3 mb-4">Let&apos;s build something together.</h2>
        <p className="text-slate-text dark:text-paper/60 max-w-xl mb-12">
          I&apos;m actively looking for internship and full-time opportunities as a
          Full Stack Developer. Reach out — I&apos;d love to hear from you.
        </p>

        <div className="max-w-xl">
          <div className="rounded-2xl bg-ink dark:bg-ink-soft border border-ink-line p-7 sm:p-8 text-paper">
            <h3 className="font-display font-semibold text-lg mb-6">Contact details</h3>
            <ul className="space-y-5">
              {infoItems.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-3">
                  <span className="p-2 rounded-lg bg-teal/10 text-teal shrink-0">
                    <Icon size={16} />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-paper/40">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="text-sm text-paper/90 hover:text-teal transition-colors break-all"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm text-paper/90">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
