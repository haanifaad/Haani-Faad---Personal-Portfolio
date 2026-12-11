import type { MouseEvent, ReactNode } from 'react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { calculateMagneticOffset } from '../utils/portfolioLogic';

type MagneticVariant = 'primary' | 'secondary' | 'dark-primary' | 'dark-secondary' | 'ghost';

interface BaseProps {
  children: ReactNode;
  variant?: MagneticVariant;
  className?: string;
  maxOffset?: number;
  cursorLabel?: string;
  ariaLabel?: string;
}

interface ButtonProps extends BaseProps {
  href?: undefined;
  to?: undefined;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

interface AnchorProps extends BaseProps {
  href: string;
  to?: undefined;
  external?: boolean;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}

interface RouterLinkProps extends BaseProps {
  to: string;
  href?: undefined;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}

export type MagneticButtonProps = ButtonProps | AnchorProps | RouterLinkProps;

const VARIANT_CLASSES: Record<MagneticVariant, string> = {
  primary:
    'bg-[#0B1324] text-white hover:bg-[#2563EB] shadow-[0_8px_24px_-12px_rgba(11,19,36,0.45)] hover:shadow-[0_12px_28px_-10px_rgba(37,99,235,0.5)]',
  secondary:
    'bg-white/80 text-[#0B1324] border border-[#0B1324]/15 hover:border-[#2563EB]/50 hover:text-[#2563EB] backdrop-blur-md',
  'dark-primary':
    'bg-[#2563EB] text-white hover:bg-[#3B82F6] shadow-[0_8px_24px_-10px_rgba(37,99,235,0.55)]',
  'dark-secondary':
    'bg-white/[0.06] text-slate-100 border border-white/15 hover:border-white/35 hover:bg-white/[0.11] backdrop-blur-md',
  ghost:
    'bg-transparent text-[#0B1324] hover:text-[#2563EB]',
};

export function MagneticButton(props: MagneticButtonProps) {
  const {
    children,
    variant = 'primary',
    className = '',
    maxOffset = 5,
    cursorLabel,
    ariaLabel,
  } = props;

  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 340, damping: 24, mass: 0.4 });
  const springY = useSpring(rawY, { stiffness: 340, damping: 24, mass: 0.4 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const offset = calculateMagneticOffset(event.clientX, event.clientY, rect, maxOffset);
    rawX.set(offset.x);
    rawY.set(offset.y);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const sharedClasses = `group inline-flex items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 active:scale-[0.98] ${VARIANT_CLASSES[variant]} ${className}`;

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReducedMotion ? undefined : { x: springX, y: springY }}
      className="inline-flex shrink-0"
    >
      {props.to !== undefined ? (
        <Link
          to={props.to}
          onClick={props.onClick}
          aria-label={ariaLabel}
          data-cursor-label={cursorLabel}
          className={sharedClasses}
        >
          {children}
        </Link>
      ) : props.href !== undefined ? (
        <a
          href={props.href}
          target={props.external ? '_blank' : undefined}
          rel={props.external ? 'noopener noreferrer' : undefined}
          onClick={props.onClick}
          aria-label={ariaLabel}
          data-cursor-label={cursorLabel}
          className={sharedClasses}
        >
          {children}
        </a>
      ) : (
        <button
          type={props.type ?? 'button'}
          onClick={props.onClick}
          aria-label={ariaLabel}
          data-cursor-label={cursorLabel}
          className={`${sharedClasses} cursor-pointer`}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
