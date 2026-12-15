import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CORRIDOR_X, EYE_Y } from "./museumWaypoints";

gsap.registerPlugin(ScrollTrigger);

/**
 * Wires GSAP ScrollTrigger camera choreography (Lobby Hero Wall -> angled turn ->
 * Exhibition Corridor -> Archive -> Contact), subtle mouse parallax, and Three.js raycasting.
 */
export function createCameraRig({
  camera,
  stations,
  exhibitMeshes,
  domElement,
  scrollContainer,
  onStationChange,
  onHoverProject,
  onSelectProject,
}) {
  // Insert an intermediate entrance waypoint so the camera turns smoothly right into the corridor
  const lobby = stations[0];
  const corridorEntryCam = new THREE.Vector3(CORRIDOR_X - 1.2, EYE_Y, 0.2);
  const corridorEntryLook = new THREE.Vector3(CORRIDOR_X, EYE_Y, -9.5);

  const camPoints = [
    new THREE.Vector3(...lobby.camPos),
    corridorEntryCam,
    ...stations.slice(1).map((s) => new THREE.Vector3(...s.camPos)),
  ];

  const lookPoints = [
    new THREE.Vector3(...lobby.lookAt),
    corridorEntryLook,
    ...stations.slice(1).map((s) => new THREE.Vector3(...s.lookAt)),
  ];

  const camCurve = new THREE.CatmullRomCurve3(camPoints, false, "catmullrom", 0.35);
  const lookCurve = new THREE.CatmullRomCurve3(lookPoints, false, "catmullrom", 0.35);

  // Compute exact arc-length progress `u` (0..1) for each station so HUD & camera stay 100% synced
  const sampleCount = 1200;
  const sampledPoints = Array.from({ length: sampleCount + 1 }, (_, i) =>
    camCurve.getPointAt(i / sampleCount),
  );
  stations.forEach((station, idx) => {
    if (idx === 0) {
      station.progress = 0;
      return;
    }
    if (idx === stations.length - 1) {
      station.progress = 1;
      return;
    }
    const targetVec = new THREE.Vector3(...station.camPos);
    let bestU = 0;
    let bestDist = Infinity;
    for (let i = 0; i <= sampleCount; i++) {
      const d = sampledPoints[i].distanceToSquared(targetVec);
      if (d < bestDist) {
        bestDist = d;
        bestU = i / sampleCount;
      }
    }
    station.progress = bestU;
  });

  const animState = { progress: 0, zoomOffset: 0 };
  const targetMouse = { x: 0, y: 0 };
  const currentMouse = { x: 0, y: 0 };
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();

  const tempCam = new THREE.Vector3();
  const tempLook = new THREE.Vector3();
  const tempDir = new THREE.Vector3();

  let lastStationIdx = -1;
  let hoveredIndex = null;

  const findNearestStation = (p) => {
    let bestIdx = 0;
    let bestDist = Infinity;
    stations.forEach((s, i) => {
      const d = Math.abs(s.progress - p);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    });
    return bestIdx;
  };

  // GSAP ScrollTrigger scrubbed timeline
  const scrollTween = gsap.to(animState, {
    progress: 1,
    ease: "none",
    scrollTrigger: {
      trigger: scrollContainer,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.15,
    },
  });

  const onPointerMove = (e) => {
    const rect = domElement.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

    targetMouse.x = nx;
    targetMouse.y = ny;

    pointerNdc.set(nx, ny);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(exhibitMeshes, false);

    if (hits.length > 0) {
      const hitProject = hits[0].object.userData?.project ?? null;
      const hitIdx = hits[0].object.userData?.projectIndex ?? null;
      domElement.style.cursor = "pointer";
      if (hitIdx !== hoveredIndex) {
        hoveredIndex = hitIdx;
        onHoverProject?.(hitProject);
      }
    } else {
      domElement.style.cursor = "default";
      if (hoveredIndex !== null) {
        hoveredIndex = null;
        onHoverProject?.(null);
      }
    }
  };

  const onClick = (e) => {
    const rect = domElement.getBoundingClientRect();
    pointerNdc.set(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -(((e.clientY - rect.top) / rect.height) * 2 - 1),
    );
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(exhibitMeshes, false);
    if (hits.length > 0) {
      const { project, projectIndex } = hits[0].object.userData || {};
      if (project) onSelectProject?.(project, projectIndex);
    }
  };

  window.addEventListener("pointermove", onPointerMove);
  domElement.addEventListener("click", onClick);

  const update = () => {
    currentMouse.x += (targetMouse.x - currentMouse.x) * 0.06;
    currentMouse.y += (targetMouse.y - currentMouse.y) * 0.06;

    const p = Math.max(0, Math.min(1, animState.progress));
    camCurve.getPointAt(p, tempCam);
    lookCurve.getPointAt(p, tempLook);

    // Subtle inspect zoom-in when a project modal opens
    if (animState.zoomOffset > 0.001) {
      tempDir.subVectors(tempLook, tempCam).normalize();
      tempCam.addScaledVector(tempDir, animState.zoomOffset);
    }

    // Gentle museum head-turn parallax
    camera.position.set(
      tempCam.x + currentMouse.x * 0.14,
      tempCam.y + currentMouse.y * 0.08,
      tempCam.z,
    );
    camera.lookAt(
      tempLook.x + currentMouse.x * 0.32,
      tempLook.y + currentMouse.y * 0.18,
      tempLook.z,
    );

    const nearest = findNearestStation(p);
    if (nearest !== lastStationIdx) {
      lastStationIdx = nearest;
      onStationChange?.(nearest, stations[nearest]);
    }
  };

  const setInspectZoom = (active) => {
    gsap.to(animState, {
      zoomOffset: active ? 1.15 : 0,
      duration: 0.65,
      ease: "power3.out",
    });
  };

  const jumpToStation = (stationIdx, lenis) => {
    const target = stations[stationIdx];
    if (!target) return;
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight,
    );
    const y = target.progress * maxScroll;
    if (lenis) {
      lenis.scrollTo(y, { duration: 1.4 });
    } else {
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const dispose = () => {
    window.removeEventListener("pointermove", onPointerMove);
    domElement.removeEventListener("click", onClick);
    scrollTween.scrollTrigger?.kill();
    scrollTween.kill();
  };

  return { update, setInspectZoom, jumpToStation, dispose };
}
