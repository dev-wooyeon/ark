'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { useEffectiveMotionMode } from '@/ui/motion/model/motion-mode';

export default function ResumeFocus({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const motionMode = useEffectiveMotionMode();

  useEffect(() => {
    if (
      !root.current ||
      motionMode !== 'full' ||
      !('IntersectionObserver' in window)
    ) {
      return;
    }

    const animations: Animation[] = [];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        animations.push(
          entry.target.animate(
            [{ transform: 'translateY(8px)' }, { transform: 'translateY(0)' }],
            { duration: 250, easing: 'ease-out' }
          )
        );
      }
    });

    for (const section of root.current.querySelectorAll(
      '.ark-resume-experience'
    )) {
      if (section.getBoundingClientRect().top >= window.innerHeight) {
        observer.observe(section);
      }
    }

    return () => {
      observer.disconnect();
      for (const animation of animations) animation.cancel();
    };
  }, [motionMode]);

  return <div ref={root}>{children}</div>;
}
