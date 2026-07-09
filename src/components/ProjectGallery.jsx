import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, Images } from "lucide-react";

export default function ProjectGallery({ images, title }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const close = () => setActiveIndex(null);
  const next = () => setActiveIndex((i) => (i + 1) % images.length);
  const prev = () => setActiveIndex((i) => (i - 1 + images.length) % images.length);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  if (!images?.length) return null;

  return (
    <div>
      <p className="font-mono text-xs uppercase tracking-wider text-slate-text dark:text-paper/40 mb-3 flex items-center gap-1.5">
        <Images size={13} /> Screenshots
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {images.map((img, i) => (
          <button
            key={img.src}
            onClick={() => setActiveIndex(i)}
            className="group relative aspect-video rounded-lg overflow-hidden border border-paper-line dark:border-ink-line bg-paper-soft dark:bg-ink"
            aria-label={`View screenshot: ${img.alt}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors" />
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className="fixed inset-0 z-[200] bg-ink/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screenshots`}
          onClick={close}
        >
          <button
            onClick={close}
            aria-label="Close gallery"
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-paper hover:bg-white/20 transition-colors"
          >
            <X size={20} />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous screenshot"
            className="absolute left-3 sm:left-6 p-2.5 rounded-full bg-white/10 text-paper hover:bg-white/20 transition-colors"
          >
            <ChevronLeft size={22} />
          </button>

          <figure
            className="max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[activeIndex].src}
              alt={images[activeIndex].alt}
              className="w-full max-h-[75vh] object-contain rounded-xl border border-ink-line"
            />
            <figcaption className="mt-3 text-center font-mono text-xs text-paper/60">
              {images[activeIndex].alt} · {activeIndex + 1} / {images.length}
            </figcaption>
          </figure>

          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next screenshot"
            className="absolute right-3 sm:right-6 p-2.5 rounded-full bg-white/10 text-paper hover:bg-white/20 transition-colors"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </div>
  );
}
