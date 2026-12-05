import { useRef, useState } from 'react';

export default function TiltCard({
  children,
  className = '',
  maxTilt = 8,
  baseRotateDeg = 0,
  glint = true,
}) {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState(
    `perspective(1000px) rotateX(0deg) rotateY(0deg) rotateZ(${baseRotateDeg}deg) scale3d(1, 1, 1)`
  );
  const [glintPos, setGlintPos] = useState({ x: 50, y: 50, opacity: 0 });

  function handleMouseMove(e) {
    const el = cardRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const rect = el.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;

    const rotateY = (relX - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - relY) * (maxTilt * 2);

    setTransformStyle(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) rotateZ(${baseRotateDeg * 0.4}deg) scale3d(1.02, 1.02, 1.02)`
    );
    setGlintPos({
      x: Math.round(relX * 100),
      y: Math.round(relY * 100),
      opacity: 1,
    });
  }

  function handleMouseLeave() {
    setTransformStyle(
      `perspective(1000px) rotateX(0deg) rotateY(0deg) rotateZ(${baseRotateDeg}deg) scale3d(1, 1, 1)`
    );
    setGlintPos((prev) => ({ ...prev, opacity: 0 }));
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
      className={[
        'relative transition-transform duration-300 ease-out will-change-transform',
        className,
      ].join(' ')}
    >
      {children}
      {glint && (
        <div
          aria-hidden="true"
          style={{
            opacity: glintPos.opacity,
            background: `radial-gradient(circle at ${glintPos.x}% ${glintPos.y}%, rgba(223, 164, 67, 0.22) 0%, rgba(255, 255, 255, 0.08) 32%, transparent 68%)`,
          }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        />
      )}
    </div>
  );
}
