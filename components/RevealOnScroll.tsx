"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface RevealOnScrollProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
}

const RevealOnScroll = ({
  children,
  delay = 0,
  duration = 0.55,
  y = 24
}: RevealOnScrollProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ amount: 0.15, once: true }}
    >
      {children}
    </motion.div>
  );
};

export default RevealOnScroll;
