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

  const camPoints = [new THREE.Vector3(...lobby.camPos), corridorEntryCam];
  const lookPoints = [new THREE.Vector3(...lobby.lookAt), corridorEntryLook];
  const stationControlPoints = new Map([[0, 0]]);

  stations.slice(1).forEach((station, stationIdx) => {
    const stationIndex = stationIdx + 1;
    const stationCam = new THREE.Vector3(...station.camPos);
    const stationLook = new THREE.Vector3(...station.lookAt);
    const isExhibit = station.kind === "exhibit";

    if (isExhibit) {
      const beforeZ = stationCam.z + 2.4;
      camPoints.push(
        new THREE.Vector3(CORRIDOR_X, EYE_Y, beforeZ),
        stationCam,
      );
      lookPoints.push(
        new THREE.Vector3(CORRIDOR_X, EYE_Y, beforeZ - 5),
        stationLook,
      );
    } else {
      camPoints.push(stationCam);
      lookPoints.push(stationLook);
    }

    stationControlPoints.set(stationIndex, camPoints.length - 1);

    if (isExhibit) {
      const afterZ = stationCam.z - 2.4;
      camPoints.push(new THREE.Vector3(CORRIDOR_X, EYE_Y, afterZ));
      lookPoints.push(new THREE.Vector3(CORRIDOR_X, EYE_Y, afterZ - 5));
    }
  });

  const camCurve = new THREE.CatmullRomCurve3(camPoints, false, "catmullrom", 0.35);
  const lookCurve = new THREE.CatmullRomCurve3(lookPoints, false, "catmullrom", 0.35);

  // Both curves share control-point indices. Use the same Catmull-Rom parameter
  // for position and look direction so every station lands on its matching aim.
  stations.forEach((station, idx) => {
    station.progress = stationControlPoints.get(idx) / (camPoints.length - 1);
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
      scrub: 0.9,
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
    camCurve.getPoint(p, tempCam);
    lookCurve.getPoint(p, tempLook);

    // Subtle inspect zoom-in when a project modal opens
    if (animState.zoomOffset > 0.001) {
      tempDir.subVectors(tempLook, tempCam).normalize();
      tempCam.addScaledVector(tempDir, animState.zoomOffset);
    }

    // Gentle museum head-turn parallax
    const stationIdx = findNearestStation(p);
    const station = stations[stationIdx];
    const stationDistance = Math.abs(station.progress - p);
    // Keep the artwork centered at stops; fade the head-turn effect between them.
    const parallax = THREE.MathUtils.smoothstep(stationDistance, 0.015, 0.09);
    camera.position.set(
      tempCam.x + currentMouse.x * 0.14 * parallax,
      tempCam.y + currentMouse.y * 0.08 * parallax,
      tempCam.z,
    );
    camera.lookAt(
      tempLook.x + currentMouse.x * 0.32 * parallax,
      tempLook.y + currentMouse.y * 0.18 * parallax,
      tempLook.z,
    );

    const nearest = stationIdx;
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
      lenis.scrollTo(y, { duration: 3.8 });
    } else {
      window.scrollTo({ top: y, behavior: "smooth" });
    }
    gsap.to(animState, { zoomOffset: 0, duration: 0.5, ease: "power3.out" });
  };

  const dispose = () => {
    window.removeEventListener("pointermove", onPointerMove);
    domElement.removeEventListener("click", onClick);
    scrollTween.scrollTrigger?.kill();
    scrollTween.kill();
  };

  return { update, setInspectZoom, jumpToStation, dispose };
}
