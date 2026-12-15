import { useEffect, useState } from "react";

/**
 * Dark Museum detail modal for inspecting an exhibited project.
 */
export default function ExhibitModal({ project, onClose }) {
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const images =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [project.image];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={project.name}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-stone-700/80 bg-[#111115] text-stone-100 shadow-2xl p-5 sm:p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="text-xs font-mono tracking-widest text-amber-400 uppercase">
              Exhibit Detail // {project.status}
            </div>
            <h2
              className="text-xl sm:text-2xl font-bold text-white mt-1"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {project.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 rounded-md border border-stone-700 text-xs font-mono text-stone-300 hover:text-white hover:border-stone-500 transition cursor-pointer"
          >
            ESC / Close
          </button>
        </div>

        {/* Main Preview Image */}
        <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-stone-800 bg-black">
          <img
            src={images[activeImage]}
            alt={`${project.name} preview ${activeImage + 1}`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Thumbnail Switcher */}
        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {images.map((src, idx) => (
              <button
                key={src}
                type="button"
                onClick={() => setActiveImage(idx)}
                className={`shrink-0 w-20 aspect-video rounded-md overflow-hidden border transition cursor-pointer ${
                  idx === activeImage
                    ? "border-amber-400 ring-1 ring-amber-400"
                    : "border-stone-800 opacity-60 hover:opacity-100"
                }`}
              >
                <img
                  src={src}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        <p className="text-sm text-stone-300 leading-relaxed">
          {project.description}
        </p>

        {project.features && project.features.length > 0 && (
          <div className="space-y-1.5">
            <div className="text-xs font-mono uppercase tracking-wider text-stone-400">
              Key Features
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-stone-300">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <span className="text-amber-400 mt-0.5">◆</span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.tags?.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded bg-stone-800/90 border border-stone-700 text-xs font-mono text-amber-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-stone-800">
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-amber-400 text-stone-950 hover:bg-amber-300 transition"
            >
              Visit Live Site ↗
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg text-xs font-medium border border-stone-700 text-stone-200 hover:bg-stone-800 transition"
            >
              View Repository ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
