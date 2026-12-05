import { useEffect, useRef, useState } from 'react';

export default function Reveal({
  children,
  className = '',
  delay = 0,
  as: Component = 'div',
  threshold = 0.04,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [hiddenDir, setHiddenDir] = useState('down'); // 'down' | 'up'

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
          } else {
            // Reset direction so element enters smoothly from top when scrolling up,
            // or from bottom when scrolling down.
            if (entry.boundingClientRect.top > 0) {
              setHiddenDir('down');
            } else if (entry.boundingClientRect.bottom < 0) {
              setHiddenDir('up');
            }
            setVisible(false);
          }
        });
      },
      { threshold, rootMargin: '0px 0px -16px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const hiddenTransform = hiddenDir === 'up' ? '-translate-y-3' : 'translate-y-3';

  return (
    <Component
      ref={ref}
      style={{
        transitionDelay: visible ? `${delay}ms` : '0ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={[
        'transition-all will-change-transform',
        visible ? 'duration-650 opacity-100 translate-y-0' : `duration-300 opacity-0 ${hiddenTransform}`,
        className,
      ].join(' ')}
    >
      {children}
    </Component>
  );
}
