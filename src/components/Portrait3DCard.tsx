import { ShieldCheck } from 'lucide-react';
import { useState, type PointerEvent } from 'react';

interface Portrait3DCardProps {
  src: string;
  alt: string;
  name: string;
  subtitle: string;
}

export function Portrait3DCard({ src, alt, name, subtitle }: Portrait3DCardProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });
  const [imgError, setImgError] = useState(false);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -y * 12,
      ry: x * 14,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, active: false });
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
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(0)`,
          transition: tilt.active
            ? 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative w-full max-w-[420px] lg:max-w-none lg:h-full min-h-[340px] sm:min-h-[420px] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white shadow-xl"
      >
        {!imgError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full min-h-[340px] sm:min-h-[420px] object-cover object-[50%_58%] contrast-110"
          />
        ) : (
          <div className="w-full h-full min-h-[340px] sm:min-h-[420px] flex flex-col items-center justify-center gap-3 p-8 bg-gradient-to-br from-zinc-900 via-[#0E1116] to-blue-950/40 text-zinc-200">
            <ShieldCheck className="w-12 h-12 text-blue-500" />
            <span className="font-display text-lg font-semibold text-center">{name}</span>
            <span className="text-xs text-zinc-400 text-center">{subtitle}</span>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex flex-col justify-end p-5 sm:p-6">
          <span className="font-display text-sm font-semibold text-white tracking-tight">
            {name}
          </span>
          <span className="text-xs text-zinc-200">{subtitle}</span>
        </div>
      </div>
    </div>
  );
}
