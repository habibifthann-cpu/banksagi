import { useEffect, useRef, useState } from 'react';

export default function AnimatedNumber({
  value,
  formatter = (n) => String(Math.round(n)),
  duration = 380,
  className = '',
}) {
  const numericTarget = Number(value) || 0;
  const [displayValue, setDisplayValue] = useState(numericTarget);
  const currentRef = useRef(numericTarget);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || duration <= 0) {
      currentRef.current = numericTarget;
      setDisplayValue(numericTarget);
      return;
    }

    const startValue = currentRef.current;
    const delta = numericTarget - startValue;

    if (delta === 0) return;

    let frameId;
    let startTime = null;

    function tick(timestamp) {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextVal = startValue + delta * eased;

      currentRef.current = nextVal;
      setDisplayValue(nextVal);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        currentRef.current = numericTarget;
        setDisplayValue(numericTarget);
      }
    }

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [numericTarget, duration]);

  return <span className={className}>{formatter(Math.round(displayValue))}</span>;
}
