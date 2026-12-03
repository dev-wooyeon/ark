'use client';

import { motion, useAnimationControls } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useRef, useEffect, useState } from 'react';
import { useMotionMode } from '@/ui/motion/model/motion-mode';

// 라우트 깊이 계산 (홈 = 0, /feed = 1, /feed/[slug] = 2)
function getRouteDepth(pathname: string): number {
  if (pathname === '/') return 0;
  const segments = pathname.split('/').filter(Boolean);
  return segments.length;
}

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { effectiveMotionMode, isInitialized } = useMotionMode();
  const prevPathRef = useRef<string>(pathname);
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');

  useEffect(() => {
    const prevDepth = getRouteDepth(prevPathRef.current);
    const currentDepth = getRouteDepth(pathname);

    // 깊이가 증가하면 forward (아래로 들어감), 감소하면 backward (위로 나감)
    if (currentDepth > prevDepth) {
      setDirection('forward');
    } else if (currentDepth < prevDepth) {
      setDirection('backward');
    }
    // 같은 레벨이면 방향 유지

    prevPathRef.current = pathname;
  }, [pathname]);

  const shouldTranslate = effectiveMotionMode === 'full' && isInitialized;
  const shouldAnimate = effectiveMotionMode !== 'off';
  const canRunTransition = shouldAnimate && isInitialized;
  const controls = useAnimationControls();
  const shouldBlur = shouldTranslate;

  useEffect(() => {
    if (!canRunTransition) return;
    controls.set('initial');
    void controls.start('animate');
    return () => controls.stop();
  }, [canRunTransition, controls, pathname]);

  if (!shouldAnimate) {
    return <div key={pathname}>{children}</div>;
  }

  // 방향에 따른 애니메이션 설정
  const variants = {
    initial: {
      opacity: 0,
      y: shouldTranslate ? (direction === 'forward' ? 18 : -18) : 0,
      scale: shouldTranslate ? 0.992 : 1,
      filter: shouldBlur ? 'blur(10px)' : 'blur(0px)',
    },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: 'blur(0px)',
    },
    exit: {
      opacity: 0,
      y: shouldTranslate ? (direction === 'forward' ? -14 : 14) : 0,
      scale: shouldTranslate ? 1.006 : 1,
      filter: shouldBlur ? 'blur(8px)' : 'blur(0px)',
    },
  };

  return (
    <motion.div
      key={pathname}
      initial={false}
      animate={controls}
      exit={canRunTransition ? 'exit' : undefined}
      variants={variants}
      transition={
        canRunTransition
          ? {
              duration: shouldTranslate ? 0.3 : 0.15,
              ease: [0.33, 1, 0.68, 1],
            }
          : undefined
      }
      style={{ willChange: 'transform, opacity, filter' }}
    >
      {children}
    </motion.div>
  );
}
