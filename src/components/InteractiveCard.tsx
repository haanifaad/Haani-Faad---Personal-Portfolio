import type { MouseEvent, ReactNode } from 'react';
import { useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { calculateCardTilt } from '../utils/portfolioLogic';

interface InteractiveCardProps {
  children: ReactNode;
  className?: string;
  theme?: 'light' | 'dark';
  enableTilt?: boolean;
  maxTiltDeg?: number;
  cursorLabel?: string;
}

export function InteractiveCard({
  children,
  className = '',
  theme = 'light',
  enableTilt = true,
  maxTiltDeg = 3,
  cursorLabel,
}: InteractiveCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [hoverState, setHoverState] = useState({
    active: false,
    rotateX: 0,
    rotateY: 0,
    glowX: 50,
    glowY: 50,
  });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const tilt = calculateCardTilt(
      event.clientX,
      event.clientY,
      rect,
      enableTilt ? maxTiltDeg : 0,
    );
    setHoverState({
      active: true,
      rotateX: tilt.rotateX,
      rotateY: tilt.rotateY,
      glowX: tilt.glowX,
      glowY: tilt.glowY,
    });
  };

  const handleMouseLeave = () => {
    setHoverState((prev) => ({
      ...prev,
      active: false,
      rotateX: 0,
      rotateY: 0,
    }));
  };

  const glowColor =
    theme === 'dark' ? 'rgba(96, 165, 250, 0.14)' : 'rgba(37, 99, 235, 0.08)';

  const transformStyle =
    !prefersReducedMotion && enableTilt
      ? `perspective(1100px) rotateX(${hoverState.rotateX}deg) rotateY(${hoverState.rotateY}deg) translate3d(0, ${hoverState.active ? '-2px' : '0px'}, 0)`
      : undefined;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor-label={cursorLabel}
      style={{
        transform: transformStyle,
        transition: hoverState.active
          ? 'transform 140ms cubic-bezier(0.16, 1, 0.3, 1)'
          : 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`relative overflow-hidden will-change-transform ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hoverState.active ? 1 : 0,
          background: `radial-gradient(520px circle at ${hoverState.glowX}% ${hoverState.glowY}%, ${glowColor}, transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}
