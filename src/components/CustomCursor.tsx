import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverType, setHoverType] = useState<'default' | 'interactive' | 'labeled'>('default');
  const [cursorLabel, setCursorLabel] = useState<string>('');
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 32, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 32, mass: 0.45 });

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      return;
    }

    const mediaQuery = window.matchMedia('(pointer: fine) and (hover: hover)');
    const updateEnabled = () => setEnabled(mediaQuery.matches);
    updateEnabled();
    mediaQuery.addEventListener('change', updateEnabled);

    return () => {
      mediaQuery.removeEventListener('change', updateEnabled);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: PointerEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const labeledEl = target?.closest<HTMLElement>('[data-cursor-label]');
      if (labeledEl) {
        const label = labeledEl.getAttribute('data-cursor-label') ?? '';
        setCursorLabel(label);
        setHoverType('labeled');
        return;
      }

      const interactiveEl = target?.closest<HTMLElement>(
        'a, button, [role="button"], [data-cursor="interactive"]',
      );
      if (interactiveEl) {
        setCursorLabel('');
        setHoverType('interactive');
      } else {
        setCursorLabel('');
        setHoverType('default');
      }
    };

    const handleLeave = () => setVisible(false);
    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) {
    return null;
  }

  const size = hoverType === 'labeled' ? 68 : hoverType === 'interactive' ? 40 : 24;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden md:flex items-center justify-center rounded-full"
      style={{
        x: ringX,
        y: ringY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        scale: isPressed ? 0.88 : 1,
        backgroundColor:
          hoverType === 'labeled'
            ? 'rgba(37, 99, 235, 0.92)'
            : hoverType === 'interactive'
              ? 'rgba(37, 99, 235, 0.08)'
              : 'rgba(37, 99, 235, 0)',
        borderColor:
          hoverType === 'labeled'
            ? 'rgba(37, 99, 235, 0.95)'
            : hoverType === 'interactive'
              ? 'rgba(37, 99, 235, 0.65)'
              : 'rgba(37, 99, 235, 0.32)',
      }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="h-full w-full rounded-full border transition-colors duration-150 flex items-center justify-center"
        style={{ borderColor: 'inherit' }}
      >
        {hoverType === 'labeled' && cursorLabel ? (
          <span className="text-[11px] font-medium tracking-tight text-white select-none">
            {cursorLabel}
          </span>
        ) : null}
      </div>
    </motion.div>
  );
}
