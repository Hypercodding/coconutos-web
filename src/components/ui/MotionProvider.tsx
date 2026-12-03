'use client';

import { DirectionProvider } from '@radix-ui/react-direction';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import type { ReactNode } from 'react';

/**
 * Client providers: Radix reading direction (arrow keys flip in RTL) and Motion with only the
 * dom animation feature set loaded (`m` components stay tiny). Motion honors reduced motion.
 */
export function MotionProvider({ children, dir }: { children: ReactNode; dir: 'ltr' | 'rtl' }) {
  return (
    <DirectionProvider dir={dir}>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LazyMotion>
    </DirectionProvider>
  );
}
