import { useEffect, useState } from "react";
import { ArrowDown, Download, Mail } from "lucide-react";
import { profile } from "../data/portfolio";

// A one-time typing effect for the tagline — the single orchestrated
// motion moment on the page, tied to the developer identity of the brand.
function useTypewriter(text, speed = 28) {
  const [output, setOutput] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setOutput(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return output;
}

export default function Hero() {
  const typed = useTypewriter(profile.tagline);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-ink text-paper"
    >
      {/* Ambient grid + glow background */}
      <div className="absolute inset-0 bg-grid-dark bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_30%,black,transparent)]" />
      <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-teal/20 blur-[110px] animate-floatSlow" />
      <div className="absolute bottom-0 -left-24 w-[360px] h-[360px] rounded-full bg-amber/10 blur-[110px]" />

      <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-24 grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
        <div>
          <p className="section-eyebrow mb-5">
            <span className="text-teal">$</span> whoami --role=full-stack-developer
          </p>

          <h1 className="font-display font-semibold text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight">
            Hi, I&apos;m {profile.name.split(" ")[0]}.
            <br />
            <span className="text-teal">{profile.role}</span>
          </h1>

          <p className="mt-6 font-mono text-sm sm:text-base text-paper/70 min-h-[3.5rem] max-w-xl">
            {typed}
            <span className="inline-block w-[2px] h-[1em] bg-teal align-middle ml-0.5 animate-blink" />
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={profile.resumeFile}
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber text-ink font-semibold text-sm hover:bg-amber-dark transition-colors shadow-lg shadow-amber/10"
            >
              <Download size={17} /> Download Resume
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-teal/40 text-paper font-semibold text-sm hover:bg-teal/10 transition-colors"
            >
              <Mail size={17} /> Contact Me
            </a>
          </div>

        </div>

        {/* Abstract illustration standing in for a personal photo */}
        <div className="relative hidden sm:flex items-center justify-center">
          <div className="relative w-full max-w-sm aspect-square">
            <svg viewBox="0 0 320 320" className="w-full h-full drop-shadow-2xl" aria-hidden="true">
              <defs>
                <linearGradient id="cardGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#111A2E" />
                  <stop offset="100%" stopColor="#0B1220" />
                </linearGradient>
              </defs>
              <rect x="20" y="20" width="280" height="280" rx="28" fill="url(#cardGrad)" stroke="#1E2A44" strokeWidth="1.5" />
              {/* window controls */}
              <circle cx="48" cy="52" r="5" fill="#F5A623" />
              <circle cx="66" cy="52" r="5" fill="#2DD4A7" opacity="0.6" />
              <circle cx="84" cy="52" r="5" fill="#7CE9CD" opacity="0.4" />
              {/* code lines */}
              <rect x="44" y="82" width="120" height="8" rx="4" fill="#2DD4A7" opacity="0.9" />
              <rect x="44" y="102" width="180" height="8" rx="4" fill="#F7F9FB" opacity="0.55" />
              <rect x="64" y="122" width="150" height="8" rx="4" fill="#F7F9FB" opacity="0.35" />
              <rect x="64" y="142" width="110" height="8" rx="4" fill="#F5A623" opacity="0.75" />
              <rect x="44" y="162" width="90" height="8" rx="4" fill="#F7F9FB" opacity="0.35" />
              <rect x="44" y="190" width="230" height="1" fill="#1E2A44" />
              {/* eco/leaf motif merging with a bracket, nodding to her sustainability project */}
              <path
                d="M160 260c-30-6-46-30-42-58 24 2 44 16 50 42 4-24 22-40 46-42 4 30-14 54-44 60z"
                fill="#2DD4A7"
                opacity="0.85"
              />
              <path d="M160 210v52" stroke="#0B1220" strokeWidth="3" strokeLinecap="round" opacity="0.3" />
            </svg>
          </div>
        </div>
      </div>

      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-paper/40 hover:text-teal transition-colors"
        aria-label="Scroll to About section"
      >
        <ArrowDown size={20} className="animate-bounce" />
      </a>
    </section>
  );
}
