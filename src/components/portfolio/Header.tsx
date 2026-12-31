import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SECTIONS, STUDIO } from "./data";

export function Header() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) =>
          setActive((now) =>
            entry.isIntersecting ? entry.target.id : now === entry.target.id ? "" : now,
          ),
        ),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    SECTIONS.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      document.getElementById("menu-button")?.focus();
    };
    const wide = matchMedia("(min-width: 901px)");
    const onWide = () => setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    document.documentElement.classList.add("locked");
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
      document.documentElement.classList.remove("locked");
    };
  }, [open]);

  return (
    <header className="site-head">
      <div className="head-bar">
        <a className="head-name" href="#top" onClick={() => setOpen(false)}>
          Ehab Alhayek
        </a>
        <nav className="head-nav" aria-label="Main navigation">
          {SECTIONS.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}>
              {active === id && (
                <motion.span
                  layoutId="nav-pill"
                  className="nav-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span>{label}</span>
            </a>
          ))}
        </nav>
        <div className="head-end">
          <a className="head-studio" href={STUDIO}>
            EM Studios <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            id="menu-button"
            type="button"
            className="head-menu"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            <i />
            <i />
          </button>
        </div>
      </div>
      <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile navigation" hidden={!open}>
        {[...SECTIONS, { id: "contact", label: "Contact" }].map(({ id, label }, i) => (
          <a
            key={id}
            href={`#${id}`}
            style={{ "--i": i } as React.CSSProperties}
            onClick={() => setOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
