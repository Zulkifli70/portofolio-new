import * as THREE from "three";
import {
  CORRIDOR_H,
  CORRIDOR_HALF_W,
  CORRIDOR_X,
  EXHIBIT_Z_START,
  EXHIBIT_Z_STEP,
} from "./museumWaypoints";

/**
 * Generates a high-DPI CanvasTexture for museum architectural signage & Hero Wall.
 */
function createPlaqueTexture({ eyebrow, title, subtitle, hint, width = 1536, height = 768 }) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, "#101014");
  grad.addColorStop(0.5, "#16161c");
  grad.addColorStop(1, "#0c0c10");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(251, 191, 36, 0.36)";
  ctx.lineWidth = 3;
  ctx.strokeRect(44, 44, width - 88, height - 88);

  ctx.textAlign = "center";

  if (eyebrow) {
    ctx.fillStyle = "#fbbf24";
    ctx.font = "600 26px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText(eyebrow, width / 2, height * 0.28);
  }

  ctx.fillStyle = "#fafaf9";
  ctx.font = "800 92px Syne, system-ui, sans-serif";
  ctx.fillText(title, width / 2, height * 0.48);

  if (subtitle) {
    ctx.fillStyle = "#d6d3d1";
    ctx.font = "500 34px SpaceGrotesk, system-ui, sans-serif";
    ctx.fillText(subtitle, width / 2, height * 0.61);
  }

  if (hint) {
    ctx.fillStyle = "rgba(251, 191, 36, 0.85)";
    ctx.font = "600 22px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText(hint, width / 2, height * 0.79);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createMarbleTexture(size = 1024) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#ecebe7";
  ctx.fillRect(0, 0, size, size);

  // soft cloudy variation
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 20 + Math.random() * 120;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const v = 200 + Math.floor(Math.random() * 35);
    g.addColorStop(0, `rgba(${v},${v},${v - 2},0.22)`);
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // marble veins
  for (let i = 0; i < 28; i++) {
    const x0 = Math.random() * size;
    let x = x0;
    let y = -40;
    ctx.beginPath();
    ctx.moveTo(x, y);
    while (y < size + 40) {
      y += 20 + Math.random() * 45;
      x += (Math.random() - 0.5) * 90;
      ctx.lineTo(x + Math.sin(y * 0.01) * 18, y);
    }
    const a = 0.06 + Math.random() * 0.12;
    ctx.strokeStyle = `rgba(70,70,78,${a})`;
    ctx.lineWidth = 0.6 + Math.random() * 2.2;
    ctx.stroke();

    // thin highlight vein
    ctx.strokeStyle = `rgba(120,120,130,${a * 0.45})`;
    ctx.lineWidth = 0.4 + Math.random() * 0.8;
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/**
 * Creates the Dark Museum 3D scene, renderer, camera, lights, lobby, corridor, and exhibit meshes.
 */
export function createMuseumScene(container, { projects, identity }) {
  const archiveZ = EXHIBIT_Z_START - projects.length * EXHIBIT_Z_STEP;
  const contactZ = archiveZ - EXHIBIT_Z_STEP;

  // Archive wall alternates sides, opposite of the last exhibit
  const lastIdx = projects.length - 1;
  const archiveSide = lastIdx >= 0 && lastIdx % 2 === 0 ? 1 : -1;

  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x08080b);
  scene.fog = new THREE.FogExp2(0x08080b, 0.017);

  const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 130);
  camera.position.set(0, 1.75, 4.6);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: "high-performance",
  });

  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;

  container.appendChild(renderer.domElement);

  const disposables = [];
  const track = (item) => {
    disposables.push(item);
    return item;
  };

  // Balanced ambient + hemisphere fill so dark architectural surfaces remain legible
  const ambientLight = new THREE.AmbientLight(0x272730, 0.85);
  scene.add(ambientLight);

  const hemiLight = new THREE.HemisphereLight(0xfef3c7, 0x111116, 0.75);
  scene.add(hemiLight);

  // Shared materials
  const wallMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x2f2f35,
      roughness: 0.82,
      metalness: 0.06,
    }),
  );
  const pillarMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x1f1f26,
      roughness: 0.68,
      metalness: 0.2,
    }),
  );
  const marbleTex = track(createMarbleTexture());
  const lobbyFloorTex = track(marbleTex.clone());
  lobbyFloorTex.repeat.set(3, 2);
  lobbyFloorTex.needsUpdate = true;
  const lobbyFloorMat = track(
    new THREE.MeshStandardMaterial({
      map: lobbyFloorTex,
      color: 0xffffff,
      roughness: 0.16,
      metalness: 0.06,
    }),
  );
  const corridorFloorTex = track(marbleTex.clone());
  corridorFloorTex.repeat.set(1.5, 10);
  corridorFloorTex.needsUpdate = true;
  const corridorFloorMat = track(
    new THREE.MeshStandardMaterial({
      map: corridorFloorTex,
      color: 0xffffff,
      roughness: 0.16,
      metalness: 0.06,
    }),
  );
  const brassMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      roughness: 0.35,
      metalness: 0.8,
      emissive: 0x451a03,
      emissiveIntensity: 0.4,
    }),
  );
  const ceilingLampMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xfde68a,
      emissiveIntensity: 1.6,
      roughness: 0.2,
    }),
  );

  // 1. LOBBY ROOM (Full-width Hero Wall at z = -4)
  const lobbyFloor = new THREE.Mesh(
    track(new THREE.PlaneGeometry(24, 10)),
    lobbyFloorMat,
  );
  lobbyFloor.rotation.x = -Math.PI / 2;
  lobbyFloor.position.set(0, 0, 3);
  lobbyFloor.receiveShadow = true;
  scene.add(lobbyFloor);

  const lobbyWall = new THREE.Mesh(
    track(new THREE.PlaneGeometry(22, CORRIDOR_H + 1)),
    wallMat,
  );
  lobbyWall.position.set(-2.5, (CORRIDOR_H + 1) / 2, -4);
  scene.add(lobbyWall);

  const heroTex = track(
    createPlaqueTexture({
      eyebrow: "MUSEUM OF DIGITAL CRAFT // EST. 2026",
      title: identity.name.toUpperCase(),
      subtitle: `${identity.role} — ${identity.location}`,
      hint: "SCROLL TO TURN RIGHT INTO EXHIBITION →",
    }),
  );
  const heroPlaque = new THREE.Mesh(
    track(new THREE.PlaneGeometry(8.2, 4.1)),
    track(
      new THREE.MeshStandardMaterial({
        map: heroTex,
        roughness: 0.48,
        metalness: 0.1,
      }),
    ),
  );
  heroPlaque.position.set(0, 2.25, -3.95);
  scene.add(heroPlaque);

  const lobbySpot = new THREE.SpotLight(0xfde68a, 46, 24, Math.PI / 4, 0.55, 1.2);
  lobbySpot.position.set(0, 5.2, 1.5);
  lobbySpot.target = heroPlaque;
  scene.add(lobbySpot);

  // 2. EXHIBITION CORRIDOR (runs along -Z at x = CORRIDOR_X)
  const corridorStartZ = -4;
  const corridorEndZ = contactZ - 8;
  const corridorLen = corridorStartZ - corridorEndZ;
  const corridorCenterZ = (corridorStartZ + corridorEndZ) / 2;

  const corridorFloor = new THREE.Mesh(
    track(new THREE.PlaneGeometry(CORRIDOR_HALF_W * 2, corridorLen)),
    corridorFloorMat,
  );
  corridorFloor.rotation.x = -Math.PI / 2;
  corridorFloor.position.set(CORRIDOR_X, 0, corridorCenterZ);
  corridorFloor.receiveShadow = true;
  scene.add(corridorFloor);

  const corridorCeiling = new THREE.Mesh(
    track(new THREE.PlaneGeometry(CORRIDOR_HALF_W * 2, corridorLen)),
    wallMat,
  );
  corridorCeiling.rotation.x = Math.PI / 2;
  corridorCeiling.position.set(CORRIDOR_X, CORRIDOR_H, corridorCenterZ);
  scene.add(corridorCeiling);

  const leftWall = new THREE.Mesh(
    track(new THREE.PlaneGeometry(corridorLen, CORRIDOR_H)),
    wallMat,
  );
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(CORRIDOR_X - CORRIDOR_HALF_W, CORRIDOR_H / 2, corridorCenterZ);
  leftWall.receiveShadow = true;
  scene.add(leftWall);

  const rightWall = new THREE.Mesh(
    track(new THREE.PlaneGeometry(corridorLen, CORRIDOR_H)),
    wallMat,
  );
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(CORRIDOR_X + CORRIDOR_HALF_W, CORRIDOR_H / 2, corridorCenterZ);
  rightWall.receiveShadow = true;
  scene.add(rightWall);



  // Architectural Pillars placed STRICTLY between exhibit bays (zero overlap with frames)
  const pillarGeo = track(new THREE.BoxGeometry(0.42, CORRIDOR_H, 0.42));
  const lampGeo = track(new THREE.BoxGeometry(2.6, 0.06, 0.18));
  const firstBayBoundary = EXHIBIT_Z_START + EXHIBIT_Z_STEP / 2; // -8.5

  for (let i = 0; i <= projects.length + 2; i++) {
    const z = firstBayBoundary - i * EXHIBIT_Z_STEP;
    if (z < contactZ + 2) break;

    [-1, 1].forEach((side) => {
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      pillar.position.set(
        CORRIDOR_X + side * (CORRIDOR_HALF_W - 0.21),
        CORRIDOR_H / 2,
        z,
      );
      scene.add(pillar);
    });

    // Recessed warm ceiling light fixture + PointLight centered in each bay
    const bayCenterZ = z - EXHIBIT_Z_STEP / 2;
    if (bayCenterZ > contactZ) {
      const lampBar = new THREE.Mesh(lampGeo, ceilingLampMat);
      lampBar.position.set(CORRIDOR_X, CORRIDOR_H - 0.04, bayCenterZ);
      scene.add(lampBar);

      const bayLight = new THREE.PointLight(0xfef3c7, 14, 5, 1.4);
      bayLight.position.set(CORRIDOR_X, CORRIDOR_H - 0.35, bayCenterZ);
      scene.add(bayLight);
    }
  }

  // Portal Archway accent at entrance of corridor (z = -4)
  const portalBeam = new THREE.Mesh(
    track(new THREE.BoxGeometry(CORRIDOR_HALF_W * 2, 0.08, 0.14)),
    brassMat,
  );
  portalBeam.position.set(CORRIDOR_X, CORRIDOR_H - 0.4, -4);
  scene.add(portalBeam);

  // 3. 5 PROJECT EXHIBIT FRAMES (centered inside each bay, zero pillar overlap)
  const loader = new THREE.TextureLoader();
  const exhibitMeshes = [];
  const frameGeo = track(new THREE.BoxGeometry(3.8, 2.35, 0.12));
  const artGeo = track(new THREE.PlaneGeometry(3.55, 2.1));

  projects.forEach((project, idx) => {
    const side = idx % 2 === 0 ? -1 : 1;
    const z = EXHIBIT_Z_START - idx * EXHIBIT_Z_STEP;
    const wallX = CORRIDOR_X + side * (CORRIDOR_HALF_W - 0.12);

    const group = new THREE.Group();
    group.position.set(wallX, 2.15, z);
    group.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;

    const frameMesh = new THREE.Mesh(frameGeo, pillarMat);
    group.add(frameMesh);

    const exhibitTrim = new THREE.Mesh(
      track(new THREE.BoxGeometry(3.84, 2.39, 0.04)),
      brassMat,
    );
    exhibitTrim.position.z = 0.02;
    group.add(exhibitTrim);

    const tex = track(loader.load(project.image));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;

    const artMat = track(
      new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.42,
        metalness: 0.05,
      }),
    );
    const artMesh = new THREE.Mesh(artGeo, artMat);
    artMesh.position.z = 0.07;
    artMesh.userData = { projectIndex: idx, project };
    group.add(artMesh);
    exhibitMeshes.push(artMesh);

    const spot = new THREE.SpotLight(0xfef3c7, 32, 10, Math.PI / 5, 0.55, 1.3);
    spot.position.set(CORRIDOR_X - side * 1.1, CORRIDOR_H - 0.3, z);
    spot.target = artMesh;
    scene.add(spot);

    scene.add(group);
  });

  // 4. ARCHIVE WALL (mounted on Right Wall so it never blocks Contact at the end of the hall)
  const archiveTex = track(
    createPlaqueTexture({
      eyebrow: "EXPERIENCE // 2022 – 2023",
      title: "JALIN MAYANTARA",
      subtitle: "UI UX Designer (Internship) — Malang, Indonesia",
      hint: "CONTINUE TO EXIT DESK →",
      width: 1280,
      height: 640,
    }),
  );
  const archiveWall = new THREE.Mesh(
    track(new THREE.PlaneGeometry(4.4, 2.3)),
    track(new THREE.MeshStandardMaterial({ map: archiveTex, roughness: 0.48 })),
  );
  const archiveWallX = CORRIDOR_X + archiveSide * (CORRIDOR_HALF_W - 0.14);
  archiveWall.position.set(archiveWallX, 2.15, archiveZ);
  archiveWall.rotation.y = archiveSide === -1 ? Math.PI / 2 : -Math.PI / 2;
  scene.add(archiveWall);

  const archiveLight = new THREE.SpotLight(0xfde68a, 30, 13, Math.PI / 4.5, 0.55, 1.3);
  archiveLight.position.set(CORRIDOR_X + archiveSide * 1.0, CORRIDOR_H - 0.3, archiveZ);
  archiveLight.target = archiveWall;
  scene.add(archiveLight);

  // 5. EXIT / CONTACT END WALL
  const exitTex = track(
    createPlaqueTexture({
      eyebrow: "EXIT DESK // COLLABORATE",
      title: "LET'S CONNECT",
      subtitle: "Fullstack Web Development • Interactive Experiences",
      hint: "USE HUD BELOW TO COPY EMAIL OR OPEN LINKS",
      width: 1280,
      height: 640,
    }),
  );
  const exitWall = new THREE.Mesh(
    track(new THREE.PlaneGeometry(6.2, 3.1)),
    track(new THREE.MeshStandardMaterial({ map: exitTex, roughness: 0.48 })),
  );
  exitWall.position.set(CORRIDOR_X, 2.2, contactZ);
  scene.add(exitWall);

  const exitLight = new THREE.PointLight(0xfde68a, 24, 16);
  exitLight.position.set(CORRIDOR_X, 4.2, contactZ + 3.2);
  scene.add(exitLight);

  const resize = (w, h) => {
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };

  const dispose = () => {
    disposables.forEach((d) => d.dispose?.());
    renderer.dispose();
    if (renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement);
    }
  };

  return {
    scene,
    camera,
    renderer,
    exhibitMeshes,
    resize,
    dispose,
  };
}
