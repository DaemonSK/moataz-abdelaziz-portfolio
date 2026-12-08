import { ReactNode, useEffect, useRef, useState } from 'react';

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  scale?: number;
}

export function ParallaxFrame({
  children,
  className = '',
  strength = 16,
  scale = 1.05,
}: ParallaxFrameProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const [offsetY, setOffsetY] = useState(0);
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (reduced || strength === 0) {
      setOffsetY(0);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = outerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const center = rect.top + rect.height / 2;
      const ratio = Math.max(-1, Math.min(1, (vh / 2 - center) / (vh * 0.7)));
      setOffsetY(Math.round(ratio * strength * 10) / 10);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reduced, strength]);

  return (
    <div ref={outerRef} className={`overflow-hidden ${className}`.trim()}>
      <div
        className="h-full w-full will-change-transform"
        style={{
          transform: reduced
            ? undefined
            : `translate3d(0, ${offsetY}px, 0) scale(${scale})`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
