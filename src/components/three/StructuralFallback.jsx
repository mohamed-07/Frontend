import React from 'react';

/**
 * Clean architectural SVG elevation fallback used when WebGL is unavailable
 * or while the 3D scene is loading.
 */
const StructuralFallback = ({ label = 'R+7 Mixed Shear-Wall + Frame Elevation' }) => (
  <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-muted-foreground select-none">
    <svg
      viewBox="0 0 280 260"
      className="h-48 w-48 stroke-primary/70 fill-none"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      {/* Foundation */}
      <rect x="40" y="220" width="200" height="14" className="fill-primary/10" />
      {/* Columns */}
      <line x1="60" y1="36" x2="60" y2="220" />
      <line x1="110" y1="36" x2="110" y2="220" />
      <line x1="170" y1="36" x2="170" y2="220" />
      <line x1="220" y1="36" x2="220" y2="220" />
      {/* Shear wall core */}
      <rect x="122" y="36" width="36" height="184" className="fill-primary/15" />
      {/* Floor slabs R+1 to R+7 */}
      {[36, 59, 82, 105, 128, 151, 174, 197].map((y) => (
        <line key={y} x1="52" y1={y} x2="228" y2={y} />
      ))}
      {/* Roof overrun */}
      <rect x="122" y="20" width="36" height="16" className="fill-primary/10" />
    </svg>
    <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-center">
      {label}
    </p>
  </div>
);

export default StructuralFallback;

