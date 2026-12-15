/**
 * Waypoints & spatial constants for the Dark Museum 3D Corridor.
 * Right-handed Three.js coordinates:
 * - Lobby Hero Wall sits at z = -4, centered at x = 0.
 * - Exhibition Corridor runs parallel to -Z at x = CORRIDOR_X (to the right of the Lobby).
 */

export const CORRIDOR_X = 11;
export const CORRIDOR_HALF_W = 4.6;
export const CORRIDOR_H = 5.4;
export const EYE_Y = 1.75;

export const EXHIBIT_Z_START = -13;
export const EXHIBIT_Z_STEP = 9.0;

/**
 * Builds the ordered list of museum stations from portfolio projects.
 * Note: exact `progress` (0..1) along the CatmullRomCurve3 is computed by `createCameraRig`
 * so HUD labels, camera position, and quick-jump buttons stay 100% synchronized.
 */
export function buildMuseumStations(projects) {
  const archiveZ = EXHIBIT_Z_START - projects.length * EXHIBIT_Z_STEP;
  const contactZ = archiveZ - EXHIBIT_Z_STEP;

  // Archive side alternates: opposite of the last exhibit's side
  const lastIdx = projects.length - 1;
  const archiveSide = lastIdx >= 0 && lastIdx % 2 === 0 ? 1 : -1;

  const exhibits = projects.map((project, index) => {
    const side = index % 2 === 0 ? -1 : 1; // -1 = left wall, +1 = right wall
    const z = EXHIBIT_Z_START - index * EXHIBIT_Z_STEP;
    const wallX = CORRIDOR_X + side * (CORRIDOR_HALF_W - 0.14);

    return {
      id: `exhibit-${index}`,
      kind: "exhibit",
      index,
      label: `0${index + 2} / EXHIBIT 0${index + 1}`,
      tag: `${side < 0 ? "LEFT WING" : "RIGHT WING"} // ${project.status.toUpperCase()}`,
      title: project.name,
      description: project.description,
      project,
      side,
      framePos: [wallX, 2.15, z],
      // Face the selected wall from the corridor with enough distance to show
      // the full frame and leave breathing room around the artwork.
      camPos: [CORRIDOR_X + side * 0.25, EYE_Y, z],
      lookAt: [wallX, 2.05, z],
      progress: 0,
    };
  });

  const archiveWallX = CORRIDOR_X + archiveSide * (CORRIDOR_HALF_W - 0.14);

  return [
    {
      id: "lobby",
      kind: "lobby",
      label: "01 / LOBBY",
      tag: "LOBBY // ENTRANCE",
      title: "Zulkifli Firdausi",
      description: "Fullstack Developer based in Indonesia.",
      camPos: [0, EYE_Y, 4.6],
      lookAt: [0, EYE_Y + 0.15, -4],
      progress: 0,
    },
    ...exhibits,
    {
      id: "archive",
      kind: "archive",
      label: "07 / ARCHIVE",
      tag: "EXPERIENCE & STACK",
      title: "Archive & Tech Wall",
      description: "Experience at Jalin Mayantara Indonesia and core engineering stack.",
      camPos: [CORRIDOR_X, EYE_Y, archiveZ],
      lookAt: [archiveWallX, 2.05, archiveZ],
      progress: 0,
    },
    {
      id: "contact",
      kind: "contact",
      label: "08 / EXIT DESK",
      tag: "CONTACT // COLLABORATE",
      title: "Let's Build Together",
      description: "Open for Fullstack Developer roles and freelance commissions.",
      camPos: [CORRIDOR_X, EYE_Y, contactZ + 5.2],
      lookAt: [CORRIDOR_X, 2.05, contactZ],
      progress: 1.0,
    },
  ];
}
