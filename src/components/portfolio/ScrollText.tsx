import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

/** Words sharpen one after the other with the scroll, after ScrollReveal by React Bits. */
export function ScrollText({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.5"] });
  const words = children.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word
          key={i}
          progress={scrollYProgress}
          at={i / words.length}
          step={4 / words.length}
          still={!!still}
        >
          {i < words.length - 1 ? `${word} ` : word}
        </Word>
      ))}
    </p>
  );
}

function Word({
  children,
  progress,
  at,
  step,
  still,
}: {
  children: string;
  progress: MotionValue<number>;
  at: number;
  step: number;
  still: boolean;
}) {
  const range = [at * (1 - step), at * (1 - step) + step];
  const opacity = useTransform(progress, range, [0.16, 1]);
  const filter = useTransform(progress, range, ["blur(5px)", "blur(0px)"]);
  if (still) return <span>{children}</span>;
  return <motion.span style={{ opacity, filter }}>{children}</motion.span>;
}
