import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  about,
  contact,
  experiences,
  identity,
  projects,
} from "./data/portfolio";
import { buildMuseumStations } from "./three/museumWaypoints";
import { initLenisGsap } from "./utils/lenisGsap";
import LoadingScreen, { LOADING_DURATION } from "./components/LoadingScreen";
import MuseumCanvas from "./components/MuseumCanvas";
import MuseumHUD from "./components/MuseumHUD";
import ExhibitModal from "./components/ExhibitModal";
import ReducedMotionMuseum from "./components/ReducedMotionMuseum";
import "./App.css";

const prefersReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function App() {
  const [loading, setLoading] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(prefersReduced);
  const [activeStationIdx, setActiveStationIdx] = useState(0);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const scrollContainerRef = useRef(null);
  const lenisRef = useRef(null);
  const rigRef = useRef(null);

  const stations = useMemo(() => buildMuseumStations(projects), []);

  // Listen to OS reduced-motion preference changes
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Wait for fonts + preloader curtain
  useEffect(() => {
    if (!loading) return;
    const min = new Promise((resolve) =>
      setTimeout(resolve, LOADING_DURATION * 1000),
    );
    const cap = new Promise((resolve) =>
      setTimeout(resolve, LOADING_DURATION * 1000 + 200),
    );
    Promise.race([Promise.all([document.fonts.ready, min]), cap]).then(() =>
      setLoading(false),
    );
  }, [loading]);

  // Synchronize Lenis smooth scroll with GSAP ScrollTrigger
  useEffect(() => {
    if (reducedMotion) return undefined;
    const { lenis, cleanup } = initLenisGsap();
    lenisRef.current = lenis;
    return () => {
      lenisRef.current = null;
      cleanup();
    };
  }, [reducedMotion]);

  // Pause Lenis background scrolling while a project modal is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedProject]);

  const handleRigReady = useCallback((rig) => {
    rigRef.current = rig;
  }, []);

  const handleStationChange = useCallback((idx) => {
    setActiveStationIdx(idx);
  }, []);

  const handleJumpStation = useCallback((idx) => {
    rigRef.current?.jumpToStation(idx, lenisRef.current);
  }, []);

  return (
    <div className="bg-[#070709] text-stone-100 min-h-screen">
      {loading && <LoadingScreen />}

      {reducedMotion ? (
        <ReducedMotionMuseum
          identity={identity}
          about={about}
          projects={projects}
          experiences={experiences}
          contact={contact}
          onInspectProject={setSelectedProject}
        />
      ) : (
        <>
          <MuseumCanvas
            projects={projects}
            identity={identity}
            stations={stations}
            scrollContainerRef={scrollContainerRef}
            inspecting={Boolean(selectedProject)}
            onRigReady={handleRigReady}
            onStationChange={handleStationChange}
            onHoverProject={setHoveredProject}
            onSelectProject={(project) => setSelectedProject(project)}
          />

          <MuseumHUD
            identity={identity}
            stations={stations}
            activeStationIdx={activeStationIdx}
            hoveredProject={hoveredProject}
            experiences={experiences}
            contact={contact}
            onJumpStation={handleJumpStation}
            onInspectProject={setSelectedProject}
          />

          {/* Scroll runway driving GSAP ScrollTrigger along the 3D museum corridor */}
          <main
            ref={scrollContainerRef}
            className="relative z-10 pointer-events-none h-[650vh]"
            aria-label="Dark Museum 3D Exhibition Runway"
          />
        </>
      )}

      <ExhibitModal
        key={selectedProject?.name ?? "closed"}
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
