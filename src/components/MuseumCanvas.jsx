import { useEffect, useRef } from "react";
import { createMuseumScene } from "../three/createMuseumScene";
import { createCameraRig } from "../three/createCameraRig";

/**
 * Full-viewport WebGL canvas hosting the Dark Museum 3D Corridor and GSAP camera rig.
 */
export default function MuseumCanvas({
  projects,
  identity,
  stations,
  scrollContainerRef,
  inspecting,
  onRigReady,
  onStationChange,
  onHoverProject,
  onSelectProject,
}) {
  const hostRef = useRef(null);
  const rigRef = useRef(null);
  const callbacksRef = useRef({
    onRigReady,
    onStationChange,
    onHoverProject,
    onSelectProject,
  });

  useEffect(() => {
    callbacksRef.current = {
      onRigReady,
      onStationChange,
      onHoverProject,
      onSelectProject,
    };
  }, [onRigReady, onStationChange, onHoverProject, onSelectProject]);

  useEffect(() => {
    const container = hostRef.current;
    const scrollContainer = scrollContainerRef.current;
    if (!container || !scrollContainer) return;

    const museum = createMuseumScene(container, { projects, identity });
    const rig = createCameraRig({
      camera: museum.camera,
      stations,
      exhibitMeshes: museum.exhibitMeshes,
      domElement: museum.renderer.domElement,
      scrollContainer,
      onStationChange: (...args) => callbacksRef.current.onStationChange?.(...args),
      onHoverProject: (...args) => callbacksRef.current.onHoverProject?.(...args),
      onSelectProject: (...args) => callbacksRef.current.onSelectProject?.(...args),
    });

    rigRef.current = rig;
    callbacksRef.current.onRigReady?.(rig);

    let rafId = 0;
    const renderLoop = () => {
      rig.update();
      museum.renderer.render(museum.scene, museum.camera);
      rafId = requestAnimationFrame(renderLoop);
    };
    rafId = requestAnimationFrame(renderLoop);

    const onResize = () => {
      museum.resize(
        container.clientWidth || window.innerWidth,
        container.clientHeight || window.innerHeight,
      );
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      rig.dispose();
      museum.dispose();
      rigRef.current = null;
      callbacksRef.current.onRigReady?.(null);
    };
  }, [projects, identity, stations, scrollContainerRef]);

  useEffect(() => {
    rigRef.current?.setInspectZoom(Boolean(inspecting));
  }, [inspecting]);

  return (
    <div
      ref={hostRef}
      className="fixed inset-0 z-0 w-full h-full bg-[#070709]"
      aria-hidden="true"
    />
  );
}
