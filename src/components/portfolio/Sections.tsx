import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Download } from "lucide-react";
import CountUp from "@/components/bits/CountUp";
import FlowingMenu from "@/components/bits/FlowingMenu";
import ProfileCard from "@/components/bits/ProfileCard";
import ScrollVelocity from "@/components/bits/ScrollVelocity";
import card from "@/assets/ehab-card.webp";
import face from "@/assets/ehab-face.webp";
import { StudioLink } from "./Brand";
import { LinesTitle, Rise } from "./Rise";
import { ScrollText } from "./ScrollText";
import { CV, EMAIL, GITHUB, LINKEDIN, SKILLS, TELEGRAM, TIMELINE, WHATSAPP } from "./data";

// Kept outside the component, because the card only redraws when its props change
const FOUNDER = (
  <>
    Founder of <StudioLink />
  </>
);

export function About() {
  return (
    <section id="about" className="band">
      <div className="shell about">
        <div>
          <h2 className="sr-only">About</h2>
          <ScrollText className="about-text">
            I study AI engineering, build websites and stores, and connect companies to automation
            that takes repetitive work off their team.
          </ScrollText>
          <p className="about-note">
            I started in technical support, fixing the machines other people depend on. That is
            still how I work: find the real problem, solve it, and leave things running.
          </p>
          <dl className="facts">
            <div>
              <dt>years in technical support</dt>
              <dd>
                <CountUp to={3} suffix="+" duration={1.4} />
              </dd>
            </div>
            <div>
              <dt>projects on this page</dt>
              <dd>
                <CountUp to={6} duration={1.8} />
              </dd>
            </div>
            <div>
              <dt>languages, Arabic and English</dt>
              <dd>
                <CountUp to={2} duration={1.2} />
              </dd>
            </div>
          </dl>
        </div>
        <Rise className="about-card">
          <ProfileCard
            avatarUrl={card}
            miniAvatarUrl={face}
            name="Ehab Alhayek"
            title={FOUNDER}
            handle="ethanmarten"
            status="Open to projects"
            statusColor="#5ee08a"
            contactText="Contact"
            backdropColor="#17336f"
            holo={0.45}
            onContactClick={() => document.getElementById("contact")?.scrollIntoView()}
          />
        </Rise>
      </div>
    </section>
  );
}

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.55"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return (
    <section id="experience" className="band">
      <div className="shell exp">
        <div className="exp-head">
          <LinesTitle lines={["Study, support", "and a studio"]} />
          <a className="btn btn-glass" href={CV}>
            <Download size={18} aria-hidden="true" /> Download CV
          </a>
        </div>
        <ol ref={ref} className="time">
          <motion.span className="time-line" style={{ scaleY: line }} aria-hidden="true" />
          {TIMELINE.map((item) => (
            <li key={item.title}>
              <motion.span
                className="time-dot"
                aria-hidden="true"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -40% 0px" }}
                transition={{ type: "spring", stiffness: 260, damping: 16 }}
              />
              <Rise>
                <p className="time-when">{item.period}</p>
                <h3>{item.title}</h3>
                <p className="time-org">{item.studio ? <StudioLink /> : item.org}</p>
                <p className="time-text">{item.text}</p>
              </Rise>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="band band-skills">
      <div className="shell">
        <LinesTitle lines={["The tools", "I work with"]} />
      </div>
      <div className="speed" aria-hidden="true">
        <ScrollVelocity
          texts={[
            "Python  /  React  /  JavaScript  /  SQL  / ",
            "Unity 6  /  CUDA  /  Framer  /  Streamlit  / ",
          ]}
          velocity={60}
          numCopies={5}
          outlineAlternate
          fadeEdges
          skewWithVelocity={6}
          className="speed-text"
        />
      </div>
      <div className="shell skill-grid">
        {SKILLS.map((group, i) => (
          <Rise key={group.title} delay={i * 0.1} className="skill">
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Rise>
        ))}
      </div>
    </section>
  );
}

const CHANNELS = [
  { text: "WhatsApp", link: WHATSAPP, meta: "+972 59 482 0775", marquee: "Send me a message" },
  {
    text: "Email",
    link: EMAIL,
    meta: "ehabalhayekm@gmail.com",
    marquee: "Tell me about the project",
  },
  { text: "Telegram", link: TELEGRAM, meta: "@ehabalhayekm", marquee: "Write to me on Telegram" },
  { text: "LinkedIn", link: LINKEDIN, meta: "ehabmalhayek", marquee: "Connect with me" },
  { text: "GitHub", link: GITHUB, meta: "@ethanmarten", marquee: "See the code" },
];

export function Contact() {
  return (
    <section id="contact" className="band band-contact">
      <div className="shell">
        <LinesTitle lines={["Have a project?", "Let’s talk about it"]} className="title-big" />
        <p className="contact-note">
          I take freelance projects, technical consulting and long-term work. Pick the way that
          suits you.
        </p>
      </div>
      <FlowingMenu
        items={CHANNELS}
        ariaLabel="Contact"
        bgColor="transparent"
        textColor="#f2f5ff"
        marqueeBgColor="#2f6bff"
        marqueeTextColor="#ffffff"
        borderColor="rgba(209,227,255,.16)"
        align="left"
        showArrow
        className="contact-menu"
      />
    </section>
  );
}

export function Footer() {
  return (
    <footer className="shell foot">
      <span>© {new Date().getFullYear()} Ehab Alhayek</span>
      <span>
        Founder of <StudioLink />
      </span>
    </footer>
  );
}
