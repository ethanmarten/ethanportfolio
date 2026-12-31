import { useEffect, useRef, useState, type PointerEvent } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Plus, X } from "lucide-react";
import { CASES, SITES, type CaseStudy } from "./data";
import { LinesTitle, Rise } from "./Rise";

/** Cards pin and shrink under the next one, after ScrollStack by React Bits. */
function SiteCard({ site, index }: { site: (typeof SITES)[number]; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const still = useReducedMotion();
  const last = index === SITES.length - 1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const enter = useScroll({ target: ref, offset: ["start end", "start start"] }).scrollYProgress;
  const scale = useTransform(scrollYProgress, [0, 1], [1, last || still ? 1 : 0.9]);
  const shade = useTransform(scrollYProgress, [0, 1], [0, last || still ? 0 : 0.6]);
  const zoom = useTransform(enter, [0, 1], [still ? 1 : 1.22, 1]);

  return (
    <li ref={ref} className="stack-item" style={{ "--i": index } as React.CSSProperties}>
      <motion.article className="stack-card" style={{ scale }}>
        <div className="stack-copy">
          <p className="stack-type">{site.type}</p>
          <h3>{site.title}</h3>
          <p className="stack-text">{site.text}</p>
          <ul className="tags" aria-label="Built with">
            {site.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
          <a className="btn btn-main" href={site.link} target="_blank" rel="noopener noreferrer">
            Open website <ArrowUpRight size={18} aria-hidden="true" />
            <span className="sr-only">: {site.title}, opens in a new tab</span>
          </a>
        </div>
        <a
          className="stack-shot"
          href={site.link}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
        >
          <motion.img
            src={site.image}
            alt={site.alt}
            style={{ scale: zoom, objectPosition: site.position }}
            loading="lazy"
          />
        </a>
        <motion.span className="stack-shade" style={{ opacity: shade }} aria-hidden="true" />
      </motion.article>
    </li>
  );
}

const trackPointer = (event: PointerEvent<HTMLElement>) => {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
};

function CaseDialog({ study, onClose }: { study: CaseStudy | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!study) return;
    ref.current?.showModal();
    document.documentElement.classList.add("locked");
    return () => document.documentElement.classList.remove("locked");
  }, [study]);

  return (
    <dialog
      ref={ref}
      className="case-dialog"
      aria-labelledby="case-title"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && ref.current?.close()}
    >
      {study && (
        <div className="case-body">
          <button
            type="button"
            className="case-close"
            aria-label="Close"
            onClick={() => ref.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>
          <p className="stack-type">{study.type}</p>
          <h3 id="case-title">{study.title}</h3>
          <p className="case-overview">{study.overview}</p>
          <dl className="case-stats">
            {study.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
          <div className="case-lists">
            <div>
              <h4>How it works</h4>
              <ul>
                {study.parts.map((part) => (
                  <li key={part}>{part}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>What I learned</h4>
              <ul>
                {study.lessons.map((lesson) => (
                  <li key={lesson}>{lesson}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function Projects() {
  const [study, setStudy] = useState<CaseStudy | null>(null);
  return (
    <section id="projects" className="band">
      <div className="shell">
        <LinesTitle lines={["Websites you can", "open right now"]} />
        <ul className="stack">
          {SITES.map((site, index) => (
            <SiteCard key={site.title} site={site} index={index} />
          ))}
        </ul>

        <div className="cases">
          <LinesTitle lines={["Work behind", "the screen"]} className="title-small" />
          <div className="case-grid">
            {CASES.map((item, i) => (
              <Rise key={item.title} delay={i * 0.1} className="case-cell">
                <button
                  type="button"
                  className="case-card"
                  onPointerMove={trackPointer}
                  onClick={() => setStudy(item)}
                >
                  <span className="case-top">
                    <span className="stack-type">{item.type}</span>
                    <span className="case-plus">
                      <Plus size={20} aria-hidden="true" />
                    </span>
                  </span>
                  <span className="case-copy">
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </span>
                </button>
              </Rise>
            ))}
          </div>
        </div>
      </div>
      <CaseDialog study={study} onClose={() => setStudy(null)} />
    </section>
  );
}
