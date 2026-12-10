import { ShieldCheck } from 'lucide-react';
import { useState, type PointerEvent } from 'react';

interface Portrait3DCardProps {
  src: string;
  alt: string;
  name: string;
  subtitle: string;
}

export function Portrait3DCard({ src, alt, name, subtitle }: Portrait3DCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glareX: 50, glareY: 50, active: false });
  const [imgError, setImgError] = useState(false);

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
      rx: (0.5 - py) * 14,
      ry: (px - 0.5) * 16,
      glareX: px * 100,
      glareY: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  return (
    <div
      className="h-full flex items-center justify-center"
      style={{ perspective: '1200px' }}
    >
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${tilt.active ? '12px' : '0px'})`,
          transition: tilt.active
            ? 'transform 110ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
          transformStyle: 'preserve-3d',
        }}
        className="relative w-full max-w-[400px] lg:max-w-none lg:h-full min-h-[360px] sm:min-h-[430px] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white shadow-2xl will-change-transform"
      >
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(59, 130, 246, 0.16), transparent 60%)`,
            opacity: tilt.active ? 1 : 0,
          }}
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
        />

        {!imgError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            style={{ transform: 'translateZ(20px)' }}
            className="w-full h-full min-h-[360px] sm:min-h-[430px] object-cover object-top bg-zinc-900"
          />
        ) : (
          <div className="w-full h-full min-h-[360px] sm:min-h-[430px] flex flex-col items-center justify-center gap-3 p-8 bg-gradient-to-br from-zinc-900 via-[#0E1116] to-blue-950/40 text-zinc-200">
            <ShieldCheck className="w-12 h-12 text-blue-500" />
            <span className="font-display text-lg font-semibold text-center">{name}</span>
            <span className="text-xs text-zinc-400 text-center">{subtitle}</span>
          </div>
        )}

        <div
          style={{ transform: 'translateZ(32px)' }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex flex-col justify-end p-5 sm:p-6 z-20"
        >
          <span className="font-display text-sm font-semibold text-white tracking-tight">
            {name}
          </span>
          <span className="text-xs text-zinc-200">{subtitle}</span>
        </div>
      </div>
    </div>
  );
}
