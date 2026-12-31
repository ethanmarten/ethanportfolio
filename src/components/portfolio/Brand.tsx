import { useId, type MouseEvent } from "react";
import { STUDIO } from "./data";

/* The two letters of the EM Studios logo. They share one coordinate system, so
   side by side they form the logo again. */
const SHAPES = {
  E: { box: "7 19 24 32", path: "M12 19h19l-5 6H7zm0 10h14l5 6H7zm0 11h19v6H7z" },
  M: { box: "29 19 28 32", path: "M35 19l10 12 12-12v27l-6 5V31l-6 7-10-12v19l-6 6V25z" },
};

function LogoLetter({ letter }: { letter: "E" | "M" }) {
  const id = useId();
  const { box, path } = SHAPES[letter];
  return (
    <svg className={`logo-letter logo-${letter.toLowerCase()}`} viewBox={box} aria-hidden="true">
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="7" y1="19" x2="57" y2="51">
        <stop stopColor="#00b7ff" />
        <stop offset=".5" stopColor="#0a7bff" />
        <stop offset="1" stopColor="#0038c8" />
      </linearGradient>
      <path d={path} fill={`url(#${id})`} />
    </svg>
  );
}

function Fold({ text }: { text: string }) {
  return (
    <span className="fold">
      <span>{text}</span>
    </span>
  );
}

/** "Ehab M Alhayek" with the studio's E and M. Folded, only the logo is left. */
export function BrandName() {
  return (
    <span className="brand-line" aria-hidden="true">
      <LogoLetter letter="E" />
      <Fold text="hab" />
      <LogoLetter letter="M" />
      <Fold text="Alhayek" />
    </span>
  );
}

const MARK = `<svg viewBox="7 19 50 32" aria-hidden="true"><path fill="#fff" d="${SHAPES.E.path}${SHAPES.M.path}"/></svg>`;

/* A blue circle grows from the click and shows the logo, then the studio opens */
function openStudio(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  event.preventDefault();
  if (document.querySelector(".studio-wipe")) return;
  const box = event.currentTarget.getBoundingClientRect();
  const wipe = document.createElement("div");
  wipe.className = "studio-wipe";
  // A keyboard click has no position, so the circle starts from the link
  wipe.style.setProperty("--x", `${event.detail ? event.clientX : box.left + box.width / 2}px`);
  wipe.style.setProperty("--y", `${event.detail ? event.clientY : box.top + box.height / 2}px`);
  wipe.innerHTML = MARK;
  document.body.append(wipe);
  window.setTimeout(() => window.location.assign(STUDIO), 620);
  // Back button: the page may return from memory with the circle still open
  window.addEventListener("pagehide", () => wipe.remove(), { once: true });
}

export function StudioLink() {
  return (
    <a className="studio-link" href={STUDIO} onClick={openStudio}>
      EM Studios
    </a>
  );
}
