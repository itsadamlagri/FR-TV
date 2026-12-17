'use client';

import { ReactNode, useEffect, useRef } from 'react';

// Le HTML serveur est visible : l’animation d’entrée est en CSS (voir globals.css).
// Après hydratation, seuls les blocs encore entièrement sous l’écran sont masqués,
// puis rejouent la même animation quand ils défilent à l’écran.
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.setAttribute('data-reveal', 'waiting');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.removeAttribute('data-reveal');
          observer.disconnect();
        }
      },
      { rootMargin: '-50px' },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      el.removeAttribute('data-reveal');
    };
  }, []);

  return ref;
}

export function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode, delay?: number, className?: string }) {
  const ref = useReveal();

  return (
    <div ref={ref} className={`reveal ${className}`} style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </div>
  );
}

export function FadeInStagger({ children, className = "" }: { children: ReactNode, className?: string }) {
  const ref = useReveal();

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function FadeInItem({ children, className = "" }: { children: ReactNode, className?: string }) {
  return (
    <div className={`reveal-item ${className}`}>
      {children}
    </div>
  );
}
