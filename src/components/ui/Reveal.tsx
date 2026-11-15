import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { clsx } from 'clsx';

type RevealProps = {
  children: React.ReactNode;
  delay?: number;
  /** distance in px the element travels up */
  y?: number;
  className?: string;
  as?: 'div' | 'section' | 'li' | 'article' | 'header' | 'figure';
  once?: boolean;
};

/**
 * Scroll-triggered entrance. Deliberately short (18px, 0.55s) so a long page
 * never feels like it is loading itself one card at a time.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 18,
  className,
  as = 'div',
  once = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once, margin: '-12% 0px -8% 0px' });
  const reduce = useReducedMotion();
  const Tag = motion[as] as typeof motion.div;

  return (
    <Tag
      ref={ref}
      initial={reduce ? false : { opacity: 0, y }}
      animate={inView || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={clsx(className)}
    >
      {children}
    </Tag>
  );
};
