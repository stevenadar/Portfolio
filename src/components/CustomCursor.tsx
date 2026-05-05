import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], input, textarea, select, .cursor-hover';

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [disabled] = useState(() =>
    window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches
  );
  const mousePos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  const hoveringRef = useRef(false);
  const hasPointerRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (disabled) return;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!hasPointerRef.current) {
        hasPointerRef.current = true;
        if (dotRef.current) dotRef.current.style.opacity = '1';
        if (ringRef.current) ringRef.current.style.opacity = '1';
      }
    };

    const getInteractiveElement = (target: EventTarget | null) => {
      return target instanceof Element ? target.closest(INTERACTIVE_SELECTOR) : null;
    };

    const setHovering = (value: boolean) => {
      if (hoveringRef.current === value) return;
      hoveringRef.current = value;

      if (dotRef.current) {
        dotRef.current.style.width = value ? '4px' : '8px';
        dotRef.current.style.height = value ? '4px' : '8px';
      }

      if (ringRef.current) {
        ringRef.current.style.width = value ? '48px' : '32px';
        ringRef.current.style.height = value ? '48px' : '32px';
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      if (getInteractiveElement(e.target)) {
        setHovering(true);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const currentInteractive = getInteractiveElement(e.target);
      if (!currentInteractive) return;

      const nextInteractive = getInteractiveElement(e.relatedTarget);
      if (currentInteractive !== nextInteractive) {
        setHovering(false);
      }
    };

    const animate = () => {
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.25;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.25;

      if (dotRef.current) {
        const dotSize = hoveringRef.current ? 4 : 8;
        dotRef.current.style.transform = `translate3d(${mousePos.current.x - dotSize / 2}px, ${mousePos.current.y - dotSize / 2}px, 0)`;
      }

      if (ringRef.current) {
        const ringSize = hoveringRef.current ? 48 : 32;
        ringRef.current.style.transform = `translate3d(${ringPos.current.x - ringSize / 2}px, ${ringPos.current.y - ringSize / 2}px, 0)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [disabled]);

  if (disabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: '#00d4ff',
          mixBlendMode: 'difference',
          pointerEvents: 'none',
          zIndex: 99999,
          opacity: 0,
          transition: 'width 0.3s ease, height 0.3s ease',
          willChange: 'transform',
          contain: 'layout paint style',
        }}
      />
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          border: '1px solid #00d4ff',
          mixBlendMode: 'difference',
          pointerEvents: 'none',
          zIndex: 99998,
          opacity: 0,
          transition: 'width 0.3s ease, height 0.3s ease',
          willChange: 'transform',
          contain: 'layout paint style',
        }}
      />
    </>
  );
}
