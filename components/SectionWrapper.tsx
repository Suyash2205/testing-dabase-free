"use client";

import { motion } from "framer-motion";

const defaultVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  delay?: number;
  as?: "section" | "div";
}

export function SectionWrapper({
  children,
  className = "",
  id,
  delay = 0,
  as: Component = "section",
}: SectionWrapperProps) {
  const MotionComp = Component === "section" ? motion.section : motion.div;
  return (
    <MotionComp
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={defaultVariants}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </MotionComp>
  );
}
