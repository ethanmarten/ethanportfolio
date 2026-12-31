import type { MouseEvent } from "react";
import logo from "@/assets/logo-em.webp";
import logoE from "@/assets/logo-e.webp";
import logoM from "@/assets/logo-m.webp";
import { STUDIO } from "./data";

/* Cut from the original logo artwork. Side by side the two letters form it again. */
const LETTERS = { e: { src: logoE, width: 214 }, m: { src: logoM, width: 306 } };

function LogoLetter({ letter }: { letter: "e" | "m" }) {
  const { src, width } = LETTERS[letter];
  return (
    <img className={`logo-letter logo-${letter}`} src={src} alt="" width={width} height={222} />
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
      <LogoLetter letter="e" />
      <Fold text="hab" />
      <LogoLetter letter="m" />
      <Fold text="Alhayek" />
    </span>
  );
}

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
  const mark = new Image();
  mark.src = logo;
  mark.alt = "";
  wipe.append(mark);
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
