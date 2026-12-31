import type { ReactNode } from "react";
import { motion } from "motion/react";

export function Rise({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 44, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Heading whose lines slide up from behind a mask, after SplitText by React Bits. */
export function LinesTitle({ lines, className = "" }: { lines: string[]; className?: string }) {
  return (
    <motion.h2
      className={`title ${className}`}
      initial="off"
      whileInView="on"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: 0.12 }}
    >
      {lines.map((line, i) => (
        <span key={line} className="title-line">
          <motion.span
            className={i ? "dim" : undefined}
            variants={{ off: { y: "112%", rotate: 4 }, on: { y: 0, rotate: 0 } }}
            transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
          >
            {line}
          </motion.span>{" "}
        </span>
      ))}
    </motion.h2>
  );
}
