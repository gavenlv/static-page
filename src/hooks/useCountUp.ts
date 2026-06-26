import { useEffect, useRef, useState } from "react";

/**
 * Animated count-up hook.
 * Animates from 0 to `target` over `duration` ms with easeOutCubic.
 */
export function useCountUp(target: number, duration = 1600, start = true) {
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!start || startedRef.current) return;
    startedRef.current = true;

    let raf = 0;
    const begin = performance.now();

    const tick = (now: number) => {
      const elapsed = now - begin;
      const t = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);

  return value;
}
