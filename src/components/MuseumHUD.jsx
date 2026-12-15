import { useState } from "react";
import { techIcons } from "../data/techIcons";

/**
 * Floating Dark Museum HUD overlay: top gallery status, hover tooltip,
 * active station card, and bottom quick-jump navigation.
 */
export default function MuseumHUD({
  identity,
  stations,
  activeStationIdx,
  hoveredProject,
  experiences,
  contact,
  onJumpStation,
  onInspectProject,
}) {
  const [copied, setCopied] = useState(false);
  const station = stations[activeStationIdx] || stations[0];
  const isLobby = station.kind === "lobby";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-between text-stone-100">
      {/* Top Gallery Bar */}
      <header className="pointer-events-auto flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 bg-[#08080b]/85">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#b7791f]" />
          <span
            className="text-xs sm:text-sm font-bold tracking-widest uppercase"
            style={{ fontFamily: "var(--font-ui)" }}
          >
            {identity.name} — Gallery
          </span>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-[#d6a24a]">{station.label}</span>
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onJumpStation(Math.max(0, activeStationIdx - 1))}
              disabled={activeStationIdx === 0}
              className="min-w-11 min-h-11 px-2 py-1 rounded border border-stone-700 text-stone-300 hover:border-[#b7791f] hover:text-[#d6a24a] disabled:opacity-35 transition cursor-pointer"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() =>
                onJumpStation(Math.min(stations.length - 1, activeStationIdx + 1))
              }
              disabled={activeStationIdx === stations.length - 1}
              className="min-w-11 min-h-11 px-2 py-1 rounded border border-stone-700 text-stone-300 hover:border-[#b7791f] hover:text-[#d6a24a] disabled:opacity-35 transition cursor-pointer"
            >
              →
            </button>
          </div>
        </div>
      </header>

      {/* Raycast Hover Prompt */}
      {hoveredProject && (
        <div className="self-center px-3.5 py-1.5 rounded border border-[#b7791f]/50 bg-[#101116] text-xs font-mono text-[#d6a24a]">
          Click frame to inspect: {hoveredProject.name}
        </div>
      )}

      {/* Bottom Area: Station Card + Quick-Jump Bar */}
      <div className="flex flex-col gap-3">
        <div className="px-4 sm:px-6 flex justify-start">
          {isLobby ? (
            <div className="pointer-events-auto inline-flex items-center gap-3 rounded border border-stone-700/80 bg-[#101116] px-3.5 py-2.5">
              <button
                type="button"
                onClick={() => onJumpStation(1)}
                className="min-h-11 px-3.5 py-2 rounded text-sm font-semibold bg-[#b7791f] text-white hover:bg-[#9a5b13] transition cursor-pointer"
              >
                Masuk Galeri →
              </button>
              <span className="text-xs font-mono text-stone-400">
                Scroll to enter corridor
              </span>
            </div>
          ) : (
            <div className="pointer-events-auto w-full max-w-md rounded border border-stone-700/80 bg-[#101116]/95 p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono tracking-widest text-[#b7791f] uppercase">
                  {station.tag}
                </span>
                <span className="text-xs font-mono text-stone-400">
                  {station.label}
                </span>
              </div>

              <h2
                className="text-xl sm:text-2xl font-bold text-white leading-snug"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {station.title}
              </h2>

              <p className="text-sm text-stone-300 leading-relaxed max-w-prose">
                {station.description}
              </p>

              {/* Station-specific actions */}
              {station.kind === "exhibit" && station.project && (
                <div className="pt-1 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onInspectProject(station.project)}
                    className="min-h-11 px-3.5 py-2 rounded text-sm font-semibold bg-[#b7791f] text-white hover:bg-[#9a5b13] transition cursor-pointer"
                  >
                    Inspect Work
                  </button>
                  <div className="flex flex-wrap gap-1">
                    {station.project.tags?.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-stone-800 text-xs font-mono text-stone-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {station.kind === "archive" && (
                <div className="space-y-2 pt-1">
                  {experiences[0] && (
                    <div className="text-xs text-stone-400 font-mono">
                      {experiences[0].position} • {experiences[0].period}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto pr-1">
                    {techIcons.map((tech) => (
                      <span
                        key={tech.name}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-stone-800/90 border border-stone-700/80 text-xs text-stone-200"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="w-3 h-3 fill-[#b7791f] shrink-0"
                          aria-hidden="true"
                        >
                          <path d={tech.path} />
                        </svg>
                        <span>{tech.name}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {station.kind === "contact" && (
                <div className="pt-1 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="min-h-11 px-3.5 py-2 rounded text-sm font-semibold bg-[#b7791f] text-white hover:bg-[#9a5b13] transition cursor-pointer"
                  >
                    {copied ? "✓ Email Copied" : "Copy Email"}
                  </button>
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-11 px-3 py-2 rounded text-sm border border-stone-700 text-stone-200 hover:border-[#b7791f] hover:bg-stone-800 transition"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="min-h-11 px-3 py-2 rounded text-sm border border-stone-700 text-stone-200 hover:border-[#b7791f] hover:bg-stone-800 transition"
                  >
                    LinkedIn ↗
                  </a>
                  <button
                    type="button"
                    onClick={() => onJumpStation(0)}
                    className="min-h-11 px-3 py-2 rounded text-sm text-stone-400 hover:text-white transition cursor-pointer"
                  >
                    ↺ Lobby
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Bottom Station Quick-Jump Strip */}
        <nav
          aria-label="Gallery stations"
          className="pointer-events-auto px-4 sm:px-6 py-2.5 border-t border-white/10 bg-[#08080b]/90 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {stations.map((s, idx) => {
              const active = idx === activeStationIdx;
              const shortLabel =
                s.kind === "lobby"
                  ? "Lobby"
                  : s.kind === "exhibit"
                    ? `0${s.index + 1}`
                    : s.kind === "archive"
                      ? "Exp"
                      : "Contact";
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Go to ${s.label}`}
                  aria-current={active ? "step" : undefined}
                  onClick={() => onJumpStation(idx)}
                  className={`min-h-11 min-w-11 px-3 rounded text-xs font-mono transition shrink-0 cursor-pointer ${
                    active
                      ? "bg-[#b7791f] text-white font-semibold"
                      : "bg-white/10 text-stone-300 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>
          <span className="hidden md:inline text-xs font-mono text-stone-400">
            Scroll • Hover • Click frame
          </span>
        </nav>
      </div>
    </div>
  );
}
