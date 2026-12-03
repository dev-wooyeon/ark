'use client';

import { motion, useAnimationControls } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useEffect, type ReactNode } from 'react';
import { useMotionMode } from '@/ui/motion/model/motion-mode';

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { effectiveMotionMode, isInitialized } = useMotionMode();
  const controls = useAnimationControls();
  const shouldAnimate = effectiveMotionMode !== 'off';

  useEffect(() => {
    if (!shouldAnimate || !isInitialized) return;
    controls.set('initial');
    void controls.start('animate');
    return () => controls.stop();
  }, [shouldAnimate, isInitialized, controls, pathname]);

  if (!shouldAnimate) {
    return <div key={pathname}>{children}</div>;
  }

  return (
    <motion.div
      key={pathname}
      initial={false}
      animate={controls}
      exit="initial"
      variants={{
        initial: { opacity: 0 },
        animate: { opacity: 1 },
      }}
      transition={{ duration: 0.15, ease: [0.33, 1, 0.68, 1] }}
    >
      {children}
    </motion.div>
  );
}
