'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { useEffectiveMotionMode } from '@/ui/motion/model/motion-mode';

export default function ResumeFocus({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const motionMode = useEffectiveMotionMode();

  useEffect(() => {
    const element = root.current;
    if (
      !element ||
      motionMode !== 'full' ||
      typeof ResizeObserver === 'undefined'
    )
      return;

    const projects = Array.from(
      element.querySelectorAll<HTMLElement>('.ark-resume-project')
    );
    let frame = 0;
    function update() {
      frame = 0;
      const center = window.innerHeight * 0.45;
      const range = window.innerHeight * 0.4;
      for (const project of projects) {
        const rect = project.getBoundingClientRect();
        const distance = Math.max(rect.top - center, center - rect.bottom, 0);
        const centerOpacity = 1 - Math.min(distance / range, 1) * 0.82;
        const entryOpacity =
          project === projects[0] ? 1 - Math.max(window.scrollY, 0) / range : 0;
        const opacity = Math.max(centerOpacity, entryOpacity);
        project.style.setProperty('--resume-focus-opacity', String(opacity));
      }
    }
    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(element);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.cancelAnimationFrame(frame);
      for (const project of projects) {
        project.style.removeProperty('--resume-focus-opacity');
      }
    };
  }, [motionMode]);

  return (
    <div ref={root} className="ark-resume-focus">
      {children}
    </div>
  );
}
