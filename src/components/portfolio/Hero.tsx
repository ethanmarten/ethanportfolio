import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import Magnet from "@/components/bits/Magnet";
import RotatingText from "@/components/bits/RotatingText";
import cutout from "@/assets/ehab-cutout.webp";
import { StudioLink } from "./Brand";
import { CV } from "./data";

const LightRays = lazy(() => import("@/components/bits/LightRays"));

const ROLES = ["websites", "online stores", "AI agents", "automations"];

function Name({ outline = false }: { outline?: boolean }) {
  let index = 0;
  return (
    <span className={outline ? "hero-name hero-name-outline" : "hero-name"} aria-hidden="true">
      {["Ehab", "Alhayek"].map((word) => (
        <span key={word} className="hero-word">
          {[...word].map((letter) => (
            <span key={index} style={{ "--i": index++ } as React.CSSProperties}>
              {letter}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const still = useReducedMotion();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", still ? "0%" : "12%"]);
  const figureY = useTransform(scrollYProgress, [0, 1], ["0%", still ? "0%" : "10%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, still ? 1 : 0]);

  return (
    <section id="top" ref={ref} className="hero">
      <div className="hero-rays" aria-hidden="true">
        {ready && (
          <Suspense fallback={null}>
            <LightRays
              raysColor="#6f9dff"
              raysSpeed={0.8}
              lightSpread={0.75}
              rayLength={2.6}
              raySharpness={0.42}
              glow={0.9}
              haze={0.35}
              intensity={1.15}
              mouseInfluence={0.16}
              maxDevicePixelRatio={1.5}
            />
          </Suspense>
        )}
      </div>

      <h1 className="sr-only">Ehab Alhayek, AI and web developer in Gaza, Palestine</h1>
      <motion.div className="hero-stage" style={{ opacity: fade }}>
        <motion.div className="hero-layer" style={{ y: nameY }}>
          <Name />
        </motion.div>
        <motion.div className="hero-figure" style={{ y: figureY }}>
          <img
            src={cutout}
            alt="Ehab Alhayek in a black suit and sunglasses"
            width={574}
            height={903}
            fetchPriority="high"
          />
        </motion.div>
        <motion.div className="hero-layer hero-layer-front" style={{ y: nameY }}>
          <Name outline />
        </motion.div>
      </motion.div>

      <div className="shell hero-foot">
        <div className="hero-role">
          <span>I build</span>{" "}
          <RotatingText
            texts={ROLES}
            rotationInterval={2600}
            staggerDuration={0.02}
            mainClassName="hero-rotate"
          />
        </div>
        <p className="hero-note">
          AI and web developer in Gaza, Palestine. Founder of <StudioLink />.
        </p>
        <div className="hero-actions">
          <Magnet padding={50} maxOffset={12}>
            <a className="btn btn-main" href="#projects">
              See my work <ArrowDown size={18} aria-hidden="true" />
            </a>
          </Magnet>
          <Magnet padding={50} maxOffset={12}>
            <a className="btn btn-glass" href="#contact">
              Contact me <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </Magnet>
          <a className="btn-text" href={CV}>
            <Download size={18} aria-hidden="true" /> Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
