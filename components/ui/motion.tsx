"use client";

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

type RevealProps = ComponentPropsWithoutRef<typeof motion.div> & {
  children: ReactNode;
  delay?: number;
  distance?: number;
};

type StaggerProps = ComponentPropsWithoutRef<typeof motion.div> & {
  children: ReactNode;
  delay?: number;
  stagger?: number;
};

const revealEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function Reveal({
  children,
  delay = 0,
  distance = 24,
  transition,
  viewport,
  initial,
  whileInView,
  ...props
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <motion.div {...props}>{children}</motion.div>;
  }

  return (
    <motion.div
      initial={initial ?? { opacity: 0, y: distance }}
      whileInView={whileInView ?? { opacity: 1, y: 0 }}
      viewport={viewport ?? { once: true, amount: 0.2 }}
      transition={
        transition ?? { duration: 0.6, delay, ease: revealEase }
      }
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  delay = 0,
  stagger = 0.12,
  transition,
  viewport,
  initial,
  whileInView,
  ...props
}: StaggerProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <motion.div {...props}>{children}</motion.div>;
  }

  return (
    <motion.div
      initial={initial ?? "hidden"}
      whileInView={whileInView ?? "visible"}
      viewport={viewport ?? { once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: transition ?? { delayChildren: delay, staggerChildren: stagger },
        },
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  distance = 20,
  transition,
  variants,
  ...props
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <motion.div {...props}>{children}</motion.div>;
  }

  return (
    <motion.div
      variants={
        variants ?? {
          hidden: { opacity: 0, y: distance },
          visible: {
            opacity: 1,
            y: 0,
            transition: transition ?? { duration: 0.55, ease: revealEase },
          },
        }
      }
      {...props}
    >
      {children}
    </motion.div>
  );
}
