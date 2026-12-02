import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { createMixedSystemBuilding } from './structuralModels';
import { disposeObject3D, isWebGLAvailable, prefersReducedMotion } from './webgl';
import StructuralFallback from './StructuralFallback';

/**
 * Interactive 3D R+7 Reinforced Concrete Building viewer for the Hero section.
 * Supports smooth transitions between Engineering Wireframe, Hybrid, and Finished Structure.
 */
const StructuralBuildingCanvas = ({ mode = 'auto', isDark = false }) => {
  const containerRef = useRef(null);
  const modeRef = useRef(mode);
  const [webglSupported] = useState(() => isWebGLAvailable());

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    if (!webglSupported) return undefined;
    const container = containerRef.current;
    if (!container) return undefined;

    const reducedMotion = prefersReducedMotion();
    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(5.4, 3.2, 6.4);
    camera.lookAt(0, 0.1, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, isDark ? 0.65 : 0.85);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, isDark ? 1.4 : 1.6);
    keyLight.position.set(6, 10, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 512;
    keyLight.shadow.mapSize.height = 512;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(isDark ? 0x60a5fa : 0x93c5fd, 0.55);
    fillLight.position.set(-6, 3, -4);
    scene.add(fillLight);

    // Subtle ground reference grid
    const gridHelper = new THREE.GridHelper(
      7,
      14,
      isDark ? 0x3b82f6 : 0x2563eb,
      isDark ? 0x1e293b : 0xe2e8f0
    );
    gridHelper.position.y = -2.05;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = isDark ? 0.35 : 0.6;
    scene.add(gridHelper);

    // Building model
    const building = createMixedSystemBuilding(isDark);
    const pivot = new THREE.Group();
    pivot.add(building.group);
    scene.add(pivot);

    // Interactive pointer state
    const pointer = {
      isDragging: false,
      lastX: 0,
      lastY: 0,
      targetRotY: 0.55,
      targetRotX: 0.04,
      hoverX: 0,
      hoverY: 0,
    };
    pivot.rotation.y = pointer.targetRotY;
    pivot.rotation.x = pointer.targetRotX;

    const onPointerDown = (e) => {
      pointer.isDragging = true;
      pointer.lastX = e.clientX;
      pointer.lastY = e.clientY;
      container.style.cursor = 'grabbing';
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (pointer.isDragging) {
        const dx = e.clientX - pointer.lastX;
        const dy = e.clientY - pointer.lastY;
        pointer.targetRotY += dx * 0.008;
        pointer.targetRotX = THREE.MathUtils.clamp(
          pointer.targetRotX + dy * 0.004,
          -0.25,
          0.35
        );
        pointer.lastX = e.clientX;
        pointer.lastY = e.clientY;
      } else {
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        pointer.hoverX = nx * 0.14;
        pointer.hoverY = ny * 0.06;
      }
    };

    const onPointerUp = () => {
      pointer.isDragging = false;
      container.style.cursor = 'grab';
    };

    container.style.cursor = 'grab';
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // ResizeObserver for responsive canvas
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          if (reducedMotion) {
            renderer.render(scene, camera);
          }
        }
      }
    });
    resizeObserver.observe(container);

    // IntersectionObserver to pause rendering when scrolled offscreen
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    // Apply wireframe <-> solid blend factor (0 = pure wireframe, 1 = finished solid)
    const applyMorphFactor = (t) => {
      const {
        concreteMat,
        foundationMat,
        shearWallMat,
        glassMat,
        wirePrimaryMat,
        wireSecondaryMat,
      } = building.materials;

      const solidOpacity = THREE.MathUtils.clamp((t - 0.15) / 0.85, 0, 1);
      const facadeOpacity = THREE.MathUtils.clamp((t - 0.55) / 0.45, 0, 1) * 0.34;
      const wireOpacity = THREE.MathUtils.lerp(0.95, 0.22, t);
      const wireSecOpacity = THREE.MathUtils.lerp(0.55, 0.1, t);

      concreteMat.opacity = solidOpacity;
      foundationMat.opacity = solidOpacity;
      shearWallMat.opacity = solidOpacity;
      glassMat.opacity = facadeOpacity;

      building.solidMeshes.forEach((m) => {
        m.visible = solidOpacity > 0.02;
      });
      building.facadeMeshes.forEach((m) => {
        m.visible = facadeOpacity > 0.02;
      });

      wirePrimaryMat.opacity = wireOpacity;
      wireSecondaryMat.opacity = wireSecOpacity;
    };

    let morph = modeRef.current === 'wireframe' ? 0 : modeRef.current === 'hybrid' ? 0.5 : 1;
    applyMorphFactor(morph);

    // Render one static frame if reduced motion is preferred
    if (reducedMotion) {
      renderer.render(scene, camera);
    }

    let rafId = null;
    const timer = new THREE.Timer();
    timer.connect(document);

    const animate = (timestamp) => {
      rafId = requestAnimationFrame(animate);
      timer.update(timestamp);
      if (!isVisible) return;

      const dt = Math.min(timer.getDelta(), 0.05);
      const elapsed = timer.getElapsed();

      // Update morph target based on mode
      const currentMode = modeRef.current;
      let targetMorph = 1;
      if (currentMode === 'wireframe') {
        targetMorph = 0;
      } else if (currentMode === 'hybrid') {
        targetMorph = 0.52;
      } else if (currentMode === 'solid') {
        targetMorph = 1;
      } else {
        // 'auto': smooth engineering cycle between wireframe (0) and finished structure (1)
        targetMorph = 0.5 + 0.5 * Math.sin(elapsed * 0.65 - Math.PI / 2);
      }

      if (!reducedMotion) {
        morph = THREE.MathUtils.lerp(morph, targetMorph, dt * 4.5);
        applyMorphFactor(morph);

        if (!pointer.isDragging) {
          pointer.targetRotY += dt * 0.14;
        }
        pivot.rotation.y = THREE.MathUtils.lerp(
          pivot.rotation.y,
          pointer.targetRotY + pointer.hoverX,
          dt * 5
        );
        pivot.rotation.x = THREE.MathUtils.lerp(
          pivot.rotation.x,
          pointer.targetRotX + pointer.hoverY,
          dt * 5
        );
      } else {
        applyMorphFactor(targetMorph);
      }

      renderer.render(scene, camera);
    };

    if (!reducedMotion) {
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      timer.dispose();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      disposeObject3D(scene);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglSupported, isDark]);

  if (!webglSupported) {
    return <StructuralFallback />;
  }

  return (
    <div
      ref={containerRef}
      className="h-full w-full touch-none select-none"
      role="img"
      aria-label="Interactive 3D structural model of an R+7 reinforced concrete building with columns, beams, shear wall core, and foundation"
    />
  );
};

export default StructuralBuildingCanvas;

