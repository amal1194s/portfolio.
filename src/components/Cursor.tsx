'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

export function Cursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const trailX = useSpring(mouseX, { stiffness: 180, damping: 24, mass: 0.5 });
  const trailY = useSpring(mouseY, { stiffness: 180, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (reduced) return;

    // Touch devices: crimson tap ripple matching Framer's NoirMouse.tsx
    if (window.matchMedia('(hover: none)').matches) {
      const onTouch = (e: TouchEvent) => {
        const t = e.touches && e.touches[0];
        if (!t) return;
        const ring = document.createElement('div');
        ring.style.cssText =
          `position:fixed;left:${t.clientX - 32}px;top:${t.clientY - 32}px;` +
          'width:64px;height:64px;border-radius:50%;border:1px solid #e10600;' +
          'pointer-events:none;z-index:90;opacity:0.85;transform:scale(0.35);' +
          'transition:transform 0.55s cubic-bezier(0.16,1,0.3,1),opacity 0.55s ease;';
        document.body.appendChild(ring);
        requestAnimationFrame(() => {
          ring.style.transform = 'scale(1.65)';
          ring.style.opacity = '0';
        });
        window.setTimeout(() => ring.remove(), 600);
      };
      window.addEventListener('touchstart', onTouch, { passive: true });
      return () => window.removeEventListener('touchstart', onTouch);
    }

    const fine = window.matchMedia('(pointer: fine)');
    if (!fine.matches) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, [role="button"], input, textarea')) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [reduced, mouseX, mouseY]);

  if (!enabled || reduced) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[80]" aria-hidden="true">
      {/* Red glow trail */}
      <motion.div
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: visible ? (hovering ? 0.55 : 0.28) : 0,
        }}
        animate={{ scale: hovering ? 1.55 : 1 }}
        transition={{ duration: 0.22 }}
        className="fixed h-16 w-16 rounded-full bg-accent/35 blur-xl"
      />
      {/* Ring */}
      <motion.div
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: visible ? 1 : 0,
        }}
        animate={{
          width: hovering ? 44 : 28,
          height: hovering ? 44 : 28,
          borderColor: hovering ? 'rgba(225,6,0,0.92)' : 'rgba(242,240,235,0.45)',
        }}
        transition={{ duration: 0.18 }}
        className="fixed rounded-full border"
      />
      {/* Crisp core dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: visible ? 1 : 0,
        }}
        className="fixed h-1.5 w-1.5 rounded-full bg-accent"
      />
    </div>
  );
}
