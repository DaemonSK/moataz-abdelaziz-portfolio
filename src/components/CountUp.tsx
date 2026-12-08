import { useEffect, useRef, useState } from 'react';

interface CountUpProps {
  target: number;
  suffix?: string;
  duration?: number;
  startWhen?: boolean;
}

export function CountUp({
  target,
  suffix = '',
  duration = 1100,
  startWhen,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [reduced] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });
  const [value, setValue] = useState(() => (reduced ? target : 0));
  const startedRef = useRef(false);

  useEffect(() => {
    if (reduced) {
      setValue(target);
      return;
    }

    let rafId = 0;

    const runAnimation = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const start = performance.now();

      const step = (now: number) => {
        const elapsed = now - start;
        const t = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        setValue(Math.round(target * eased));
        if (t < 1) {
          rafId = window.requestAnimationFrame(step);
        } else {
          setValue(target);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    if (startWhen !== undefined) {
      if (startWhen) runAnimation();
      return () => {
        if (rafId) window.cancelAnimationFrame(rafId);
      };
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setValue(target);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            runAnimation();
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target, duration, reduced, startWhen]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}
