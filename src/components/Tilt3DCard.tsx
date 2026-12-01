import { useState, type PointerEvent, type ReactNode } from 'react';

interface Tilt3DCardProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
}

export function Tilt3DCard({
  children,
  className = '',
  intensity = 8,
}: Tilt3DCardProps) {
  const [tilt, setTilt] = useState({
    rx: 0,
    ry: 0,
    glareX: 50,
    glareY: 50,
    active: false,
  });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (
      e.pointerType === 'touch' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * intensity,
      ry: (px - 0.5) * intensity,
      glareX: px * 100,
      glareY: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  return (
    <div style={{ perspective: '1200px' }} className="h-full">
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${tilt.active ? '8px' : '0px'})`,
          transition: tilt.active
            ? 'transform 110ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
          transformStyle: 'preserve-3d',
        }}
        className={`relative h-full will-change-transform ${className}`}
      >
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(59, 130, 246, 0.14), transparent 55%)`,
            opacity: tilt.active ? 1 : 0,
          }}
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-200 z-10"
        />
        {children}
      </div>
    </div>
  );
}
