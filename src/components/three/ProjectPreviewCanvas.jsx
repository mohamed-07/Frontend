import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  createFoundationAssemblyModel,
  createMixedSystemBuilding,
  createResidentialFrameModel,
} from './structuralModels';
import { disposeObject3D, isWebGLAvailable, prefersReducedMotion } from './webgl';
import StructuralFallback from './StructuralFallback';

/**
 * Lightweight 3D structural preview canvas for project cards.
 * Pauses rendering when offscreen and rotates smoothly on hover.
 */
const ProjectPreviewCanvas = ({ variant = 'mixed-frame', isDark = false, title }) => {
  const containerRef = useRef(null);
  const hoveredRef = useRef(false);
  const [webglSupported] = useState(() => isWebGLAvailable());

  useEffect(() => {
    if (!webglSupported) return undefined;
    const container = containerRef.current;
    if (!container) return undefined;

    const reducedMotion = prefersReducedMotion();
    const width = container.clientWidth || 320;
    const height = container.clientHeight || 220;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 50);
    camera.position.set(4.2, 2.6, 4.8);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'default',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, isDark ? 0.7 : 0.9);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.35);
    dirLight.position.set(4, 7, 5);
    scene.add(dirLight);

    let modelGroup;
    if (variant === 'residential-frame') {
      modelGroup = createResidentialFrameModel(isDark);
    } else if (variant === 'foundation-slab') {
      modelGroup = createFoundationAssemblyModel(isDark);
    } else {
      const built = createMixedSystemBuilding(isDark);
      built.materials.glassMat.opacity = 0.25;
      built.materials.wirePrimaryMat.opacity = 0.5;
      built.materials.wireSecondaryMat.opacity = 0.2;
      modelGroup = built.group;
      modelGroup.scale.setScalar(0.76);
    }

    const pivot = new THREE.Group();
    pivot.add(modelGroup);
    pivot.rotation.y = 0.6;
    scene.add(pivot);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
          renderer.render(scene, camera);
        }
      }
    });
    resizeObserver.observe(container);

    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    renderer.render(scene, camera);

    let rafId = null;
    const timer = new THREE.Timer();
    timer.connect(document);

    const animate = (timestamp) => {
      rafId = requestAnimationFrame(animate);
      timer.update(timestamp);
      if (!isVisible || reducedMotion) return;

      const dt = Math.min(timer.getDelta(), 0.05);
      const speed = hoveredRef.current ? 0.55 : 0.12;
      pivot.rotation.y += dt * speed;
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
      disposeObject3D(scene);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglSupported, variant, isDark]);

  if (!webglSupported) {
    return <StructuralFallback label={title} />;
  }

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      className="h-full w-full select-none"
      role="img"
      aria-label={`3D structural preview for ${title}`}
    />
  );
};

export default ProjectPreviewCanvas;

