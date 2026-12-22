import React, { useRef, useState } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  glare?: boolean;
  scaleOnHover?: number;
  depth3d?: boolean;
}

/**
 * Lightweight, compositor-only 3D perspective tilt wrapper.
 * Automatically omits inline transforms when idle, on coarse pointers/mobile,
 * or when reduced motion is preferred so idle cards allocate zero extra GPU layers.
 */
export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  maxTilt = 4,
  glare = true,
  scaleOnHover = 1.012,
  depth3d = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState<string>('');
  const [isActive, setIsActive] = useState(false);
  const [glarePos, setGlarePos] = useState<{ x: number; y: number }>({
    x: 50,
    y: 50,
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

    setIsActive(true);
    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(${scaleOnHover}, ${scaleOnHover}, 1)`
    );
    if (glare) {
      setGlarePos({ x: px * 100, y: py * 100 });
    }
  };

  const handleMouseLeave = () => {
    setIsActive(false);
    setTransform('');
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-tilt-active={isActive ? 'true' : undefined}
      className={`relative tilt-card-surface ${depth3d ? 'tilt-preserve-3d' : ''} ${className}`}
      style={
        transform
          ? {
              transform,
              transition: 'transform 110ms ease-out',
            }
          : isActive
            ? {
                transition: 'transform 480ms cubic-bezier(0.16, 1, 0.3, 1)',
              }
            : undefined
      }
    >
      {children}
      {glare && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 transition-opacity duration-300"
          style={{
            opacity: isActive ? 1 : 0,
            background: `radial-gradient(360px circle at ${glarePos.x}% ${glarePos.y}%, rgba(223, 183, 108, 0.16), transparent 62%)`,
          }}
        />
      )}
    </div>
  );
};
