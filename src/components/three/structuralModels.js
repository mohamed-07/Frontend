import * as THREE from 'three';

/**
 * Helper to add a solid mesh + matching crisp EdgesGeometry wireframe
 * so we can cross-fade between technical CAD wireframe and finished structure.
 */
const addStructuralPart = ({
  parent,
  geometry,
  solidMaterial,
  wireMaterial,
  position = [0, 0, 0],
  isFacade = false,
  solidMeshes,
  facadeMeshes,
  wireLines,
}) => {
  const mesh = new THREE.Mesh(geometry, solidMaterial);
  mesh.position.set(...position);
  mesh.castShadow = !isFacade;
  mesh.receiveShadow = true;
  parent.add(mesh);

  if (isFacade) {
    facadeMeshes.push(mesh);
  } else {
    solidMeshes.push(mesh);
  }

  const edgesGeo = new THREE.EdgesGeometry(geometry, 25);
  const lines = new THREE.LineSegments(edgesGeo, wireMaterial);
  lines.position.set(...position);
  parent.add(lines);
  wireLines.push(lines);
};

/**
 * Builds an R+7 Reinforced Concrete Building (Mixed Shear-Wall + Frame System)
 * with visible foundation mat, footings, columns, beams, shear-wall core, slabs, and glazing.
 */
export const createMixedSystemBuilding = (isDark = false) => {
  const group = new THREE.Group();
  const solidMeshes = [];
  const facadeMeshes = [];
  const wireLines = [];

  const concreteMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x94a3b8 : 0xcbd5e1,
    roughness: 0.78,
    metalness: 0.08,
    transparent: true,
    opacity: 1,
  });

  const foundationMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x475569 : 0x64748b,
    roughness: 0.9,
    metalness: 0.05,
    transparent: true,
    opacity: 1,
  });

  const shearWallMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x64748b : 0x94a3b8,
    roughness: 0.72,
    metalness: 0.1,
    transparent: true,
    opacity: 1,
  });

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: isDark ? 0x38bdf8 : 0x0284c7,
    roughness: 0.15,
    metalness: 0.1,
    transmission: 0.35,
    transparent: true,
    opacity: 0.32,
  });

  const wirePrimaryMat = new THREE.LineBasicMaterial({
    color: isDark ? 0x60a5fa : 0x1d4ed8,
    transparent: true,
    opacity: 0.9,
  });

  const wireSecondaryMat = new THREE.LineBasicMaterial({
    color: isDark ? 0x38bdf8 : 0x0369a1,
    transparent: true,
    opacity: 0.45,
  });

  const floors = 8; // R+7 (Ground + 7 stories)
  const floorH = 0.48;
  const width = 3.2;
  const depth = 2.2;
  const colPositionsX = [-1.45, -0.48, 0.48, 1.45];
  const colPositionsZ = [-0.95, 0, 0.95];

  // Shared geometries
  const matFoundationGeo = new THREE.BoxGeometry(width + 0.5, 0.16, depth + 0.5);
  const footingGeo = new THREE.BoxGeometry(0.42, 0.18, 0.42);
  const slabGeo = new THREE.BoxGeometry(width, 0.08, depth);
  const colGeo = new THREE.BoxGeometry(0.13, floorH, 0.13);
  const beamXGeo = new THREE.BoxGeometry(width, 0.11, 0.1);
  const beamZGeo = new THREE.BoxGeometry(0.1, 0.11, depth);
  const shearWallLongGeo = new THREE.BoxGeometry(0.95, floorH, 0.12);
  const shearWallSideGeo = new THREE.BoxGeometry(0.12, floorH, 0.75);
  const facadeCoreGeo = new THREE.BoxGeometry(width - 0.12, floorH - 0.12, depth - 0.12);

  // 1. Foundation raft & isolated footings
  addStructuralPart({
    parent: group,
    geometry: matFoundationGeo,
    solidMaterial: foundationMat,
    wireMaterial: wirePrimaryMat,
    position: [0, -0.18, 0],
    solidMeshes,
    facadeMeshes,
    wireLines,
  });

  colPositionsX.forEach((x) => {
    colPositionsZ.forEach((z) => {
      addStructuralPart({
        parent: group,
        geometry: footingGeo,
        solidMaterial: foundationMat,
        wireMaterial: wireSecondaryMat,
        position: [x, -0.02, z],
        solidMeshes,
        facadeMeshes,
        wireLines,
      });
    });
  });

  // 2. Floors: columns, shear walls, beams, slabs, and glazing
  for (let f = 0; f < floors; f++) {
    const baseY = f * floorH;
    const midY = baseY + floorH * 0.5;

    // Columns at structural grid intersections
    colPositionsX.forEach((x) => {
      colPositionsZ.forEach((z) => {
        // Skip interior center columns where shear wall core sits
        if (Math.abs(x) < 0.6 && z === 0) return;
        addStructuralPart({
          parent: group,
          geometry: colGeo,
          solidMaterial: concreteMat,
          wireMaterial: wirePrimaryMat,
          position: [x, midY, z],
          solidMeshes,
          facadeMeshes,
          wireLines,
        });
      });
    });

    // Central Shear-Wall Core (U-shaped core for seismic lateral resistance)
    addStructuralPart({
      parent: group,
      geometry: shearWallLongGeo,
      solidMaterial: shearWallMat,
      wireMaterial: wirePrimaryMat,
      position: [0, midY, -0.35],
      solidMeshes,
      facadeMeshes,
      wireLines,
    });
    addStructuralPart({
      parent: group,
      geometry: shearWallSideGeo,
      solidMaterial: shearWallMat,
      wireMaterial: wirePrimaryMat,
      position: [-0.42, midY, 0],
      solidMeshes,
      facadeMeshes,
      wireLines,
    });
    addStructuralPart({
      parent: group,
      geometry: shearWallSideGeo,
      solidMaterial: shearWallMat,
      wireMaterial: wirePrimaryMat,
      position: [0.42, midY, 0],
      solidMeshes,
      facadeMeshes,
      wireLines,
    });

    // Beams along X and Z perimeter + interior grid
    const beamY = baseY + floorH - 0.06;
    colPositionsZ.forEach((z) => {
      addStructuralPart({
        parent: group,
        geometry: beamXGeo,
        solidMaterial: concreteMat,
        wireMaterial: wireSecondaryMat,
        position: [0, beamY, z],
        solidMeshes,
        facadeMeshes,
        wireLines,
      });
    });
    [-1.45, 1.45].forEach((x) => {
      addStructuralPart({
        parent: group,
        geometry: beamZGeo,
        solidMaterial: concreteMat,
        wireMaterial: wireSecondaryMat,
        position: [x, beamY, 0],
        solidMeshes,
        facadeMeshes,
        wireLines,
      });
    });

    // Floor Slab
    addStructuralPart({
      parent: group,
      geometry: slabGeo,
      solidMaterial: concreteMat,
      wireMaterial: wirePrimaryMat,
      position: [0, baseY + floorH, 0],
      solidMeshes,
      facadeMeshes,
      wireLines,
    });

    // Architectural curtain-wall glazing volume (appears in finished mode)
    addStructuralPart({
      parent: group,
      geometry: facadeCoreGeo,
      solidMaterial: glassMat,
      wireMaterial: wireSecondaryMat,
      position: [0, midY, 0],
      isFacade: true,
      solidMeshes,
      facadeMeshes,
      wireLines,
    });
  }

  // Roof parapet / elevator overrun
  const roofY = floors * floorH;
  const overrunGeo = new THREE.BoxGeometry(1.1, 0.34, 0.9);
  addStructuralPart({
    parent: group,
    geometry: overrunGeo,
    solidMaterial: shearWallMat,
    wireMaterial: wirePrimaryMat,
    position: [0, roofY + 0.2, -0.05],
    solidMeshes,
    facadeMeshes,
    wireLines,
  });

  // Center vertically for clean framing
  group.position.y = -(floors * floorH) / 2 + 0.1;

  return {
    group,
    solidMeshes,
    facadeMeshes,
    wireLines,
    materials: {
      concreteMat,
      foundationMat,
      shearWallMat,
      glassMat,
      wirePrimaryMat,
      wireSecondaryMat,
    },
  };
};

/**
 * Compact 4-story residential reinforced concrete frame for project previews.
 */
export const createResidentialFrameModel = (isDark = false) => {
  const group = new THREE.Group();
  const concreteMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x94a3b8 : 0xcbd5e1,
    roughness: 0.75,
    metalness: 0.08,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x38bdf8 : 0x1d4ed8,
    roughness: 0.35,
    metalness: 0.15,
    transparent: true,
    opacity: 0.25,
  });
  const wireMat = new THREE.LineBasicMaterial({
    color: isDark ? 0x60a5fa : 0x1e40af,
    transparent: true,
    opacity: 0.75,
  });

  const floors = 4;
  const floorH = 0.55;
  const colGeo = new THREE.BoxGeometry(0.14, floorH, 0.14);
  const slabGeo = new THREE.BoxGeometry(2.6, 0.09, 1.8);
  const glassGeo = new THREE.BoxGeometry(2.45, floorH - 0.12, 1.65);

  const slabEdge = new THREE.EdgesGeometry(slabGeo);
  const baseGeo = new THREE.BoxGeometry(2.9, 0.14, 2.1);
  const baseMesh = new THREE.Mesh(baseGeo, concreteMat);
  baseMesh.position.y = -0.1;
  group.add(baseMesh);
  group.add(new THREE.LineSegments(new THREE.EdgesGeometry(baseGeo), wireMat)).position.set(0, -0.1, 0);

  const xs = [-1.15, 0, 1.15];
  const zs = [-0.75, 0.75];

  for (let f = 0; f < floors; f++) {
    const y = f * floorH;
    xs.forEach((x) => {
      zs.forEach((z) => {
        const col = new THREE.Mesh(colGeo, concreteMat);
        col.position.set(x, y + floorH / 2, z);
        group.add(col);
      });
    });

    const slab = new THREE.Mesh(slabGeo, concreteMat);
    slab.position.set(0, y + floorH, 0);
    group.add(slab);

    const lines = new THREE.LineSegments(slabEdge, wireMat);
    lines.position.set(0, y + floorH, 0);
    group.add(lines);

    const glass = new THREE.Mesh(glassGeo, accentMat);
    glass.position.set(0, y + floorH / 2, 0);
    group.add(glass);
  }

  group.position.y = -(floors * floorH) / 2;
  return group;
};

/**
 * Reinforced concrete foundation footings, tie-beams & stub columns assembly.
 */
export const createFoundationAssemblyModel = (isDark = false) => {
  const group = new THREE.Group();
  const concreteMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x64748b : 0x94a3b8,
    roughness: 0.85,
    metalness: 0.05,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: isDark ? 0x60a5fa : 0x1d4ed8,
    roughness: 0.4,
    metalness: 0.4,
  });
  const wireMat = new THREE.LineBasicMaterial({
    color: isDark ? 0x93c5fd : 0x1e3a8a,
    transparent: true,
    opacity: 0.8,
  });

  const footingGeo = new THREE.BoxGeometry(0.75, 0.25, 0.75);
  const footingEdge = new THREE.EdgesGeometry(footingGeo);
  const stubGeo = new THREE.BoxGeometry(0.22, 0.7, 0.22);
  const rebarGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.95, 8);
  const tieXGeo = new THREE.BoxGeometry(2.0, 0.16, 0.16);
  const tieZGeo = new THREE.BoxGeometry(0.16, 0.16, 1.5);

  const coords = [
    [-0.95, -0.7],
    [0.95, -0.7],
    [-0.95, 0.7],
    [0.95, 0.7],
  ];

  coords.forEach(([x, z]) => {
    const pad = new THREE.Mesh(footingGeo, concreteMat);
    pad.position.set(x, -0.25, z);
    group.add(pad);

    const padLines = new THREE.LineSegments(footingEdge, wireMat);
    padLines.position.set(x, -0.25, z);
    group.add(padLines);

    const stub = new THREE.Mesh(stubGeo, concreteMat);
    stub.position.set(x, 0.2, z);
    group.add(stub);

    // Corner rebar dowels protruding from stub columns
    [
      [-0.06, -0.06],
      [0.06, -0.06],
      [-0.06, 0.06],
      [0.06, 0.06],
    ].forEach(([rx, rz]) => {
      const bar = new THREE.Mesh(rebarGeo, steelMat);
      bar.position.set(x + rx, 0.35, z + rz);
      group.add(bar);
    });
  });

  [-0.7, 0.7].forEach((z) => {
    const beam = new THREE.Mesh(tieXGeo, concreteMat);
    beam.position.set(0, -0.05, z);
    group.add(beam);
  });

  [-0.95, 0.95].forEach((x) => {
    const beam = new THREE.Mesh(tieZGeo, concreteMat);
    beam.position.set(x, -0.05, 0);
    group.add(beam);
  });

  return group;
};

