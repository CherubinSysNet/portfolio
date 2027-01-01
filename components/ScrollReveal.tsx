import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  xOffset?: number;
  className?: string;
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
  as?: 'div' | 'section' | 'article' | 'aside';
}

/**
 * Custom hook providing a lightweight, pure Intersection Observer trigger
 * if custom non-motion elements need scroll-triggered visibility.
 */
export function useScrollReveal(options: {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
} = {}) {
  const { threshold = 0.15, rootMargin = '0px 0px -50px 0px', once = true } = options;
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const target = ref.current;
    if (!target) return;

    // Check if IntersectionObserver is supported
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once) {
            observer.unobserve(target);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(target);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, once]);

  return { ref, isVisible };
}

/**
 * ScrollReveal component that triggers a smooth fade-in and slide-up animation
 * as sections and elements enter the viewport during scrolling.
 */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  delay = 0,
  duration = 0.75,
  yOffset = 40,
  xOffset = 0,
  className = 'w-full',
  threshold = 0.05,
  rootMargin = '0px 0px -40px 0px',
  once = true,
  as = 'div',
}) => {
  const shouldReduceMotion = useReducedMotion();

  // If the user has requested reduced motion, gracefully degrade to instant or pure opacity fade
  const initialVariants = shouldReduceMotion
    ? { opacity: 0 }
    : { opacity: 0, y: yOffset, x: xOffset };

  const inViewVariants = shouldReduceMotion
    ? { opacity: 1 }
    : { opacity: 1, y: 0, x: 0 };

  const MotionComponent = motion[as];

  return (
    <MotionComponent
      initial={initialVariants}
      whileInView={inViewVariants}
      viewport={{
        once,
        amount: threshold,
        margin: rootMargin,
      }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1], // Smooth cubic bezier easing
      }}
      className={className}
    >
      {children}
    </MotionComponent>
  );
};

export default ScrollReveal;
