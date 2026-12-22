import React, { useRef, useState } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
  scaleOnHover?: number;
}

/**
 * Lightweight, compositor-only 3D perspective tilt wrapper.
 * Automatically disables interactive tilt on touch devices or when
 * the user prefers reduced motion.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  maxTilt = 4,
  glare = true,
  scaleOnHover = 1.01,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState<string>('');
  const [glarePos, setGlarePos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const canTilt = () => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if (window.matchMedia('(pointer: coarse)').matches) return false;
    return true;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scaleOnHover}, ${scaleOnHover}, 1)`
    );
    if (glare) {
      setGlarePos({ x: px * 100, y: py * 100, active: true });
    }
  };

  const handleMouseLeave = () => {
    setTransform('');
    if (glare) {
      setGlarePos((prev) => ({ ...prev, active: false }));
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative tilt-card-surface ${className}`}
      style={{
        transform: transform || 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transition: transform
          ? 'transform 110ms ease-out'
          : 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 transition-opacity duration-300"
          style={{
            opacity: glarePos.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${glarePos.x}% ${glarePos.y}%, rgba(223, 183, 108, 0.14), transparent 62%)`,
          }}
        />
      )}
    </div>
  );
};
