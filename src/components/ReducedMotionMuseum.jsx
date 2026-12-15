import { useState } from "react";
import { techIcons } from "../data/techIcons";

/**
 * Accessible 2D Dark Museum fallback when prefers-reduced-motion is enabled.
 */
export default function ReducedMotionMuseum({
  identity,
  about,
  projects,
  experiences,
  contact,
  onInspectProject,
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <div className="min-h-screen bg-[#08080b] text-stone-100 px-5 sm:px-10 py-10 space-y-14 max-w-5xl mx-auto">
      <header className="border-b border-stone-800 pb-8 space-y-3">
        <div className="text-xs font-mono tracking-widest text-[#b7791f] uppercase">
          Dark Museum // {identity.location}
        </div>
        <h1
          className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {identity.name}
        </h1>
        <p className="text-base sm:text-lg text-stone-300">
          {identity.role} — {about.short}
        </p>
      </header>

      <section className="space-y-5">
        <h2 className="text-xs font-mono tracking-widest text-[#b7791f] uppercase">
          Selected Exhibits ({projects.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((p) => (
            <article
              key={p.name}
              className="rounded border border-stone-800 bg-[#101116] overflow-hidden flex flex-col justify-between"
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-full aspect-video object-cover border-b border-stone-800"
              />
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">{p.name}</h3>
                  <span className="text-xs font-mono text-[#d6a24a]">
                    {p.status}
                  </span>
                </div>
                <p className="text-sm text-stone-300 leading-relaxed">
                  {p.description}
                </p>
                <button
                  type="button"
                  onClick={() => onInspectProject(p)}
                  className="min-h-11 px-3.5 py-2 rounded text-sm font-semibold bg-[#b7791f] text-white hover:bg-[#9a5b13] cursor-pointer"
                >
                  Inspect Work
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-stone-800 pt-8">
        <div className="space-y-3">
          <h2 className="text-xs font-mono tracking-widest text-[#b7791f] uppercase">
            Experience
          </h2>
          {experiences.map((exp) => (
            <div key={exp.company} className="space-y-1">
              <div className="text-base font-bold text-white">
                {exp.company}
              </div>
              <div className="text-xs font-mono text-stone-400">
                {exp.position} • {exp.period} • {exp.location}
              </div>
            </div>
          ))}
        </div>
        <div className="space-y-3">
          <h2 className="text-xs font-mono tracking-widest text-[#b7791f] uppercase">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {techIcons.map((t) => (
              <span
                key={t.name}
                className="px-2.5 py-1 rounded bg-stone-900 border border-stone-800 text-xs text-stone-200"
              >
                {t.name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-800 pt-8 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleCopy}
          className="min-h-11 px-4 py-2 rounded text-sm font-semibold bg-[#b7791f] text-white hover:bg-[#9a5b13] cursor-pointer"
        >
          {copied ? "✓ Email Copied" : `Copy ${contact.email}`}
        </button>
        <a
          href={contact.github}
          target="_blank"
          rel="noreferrer"
          className="min-h-11 px-4 py-2 rounded text-sm border border-stone-700 text-stone-200"
        >
          GitHub ↗
        </a>
        <a
          href={contact.linkedin}
          target="_blank"
          rel="noreferrer"
          className="min-h-11 px-4 py-2 rounded text-sm border border-stone-700 text-stone-200"
        >
          LinkedIn ↗
        </a>
      </footer>
    </div>
  );
}
