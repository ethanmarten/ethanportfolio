import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import ClickSpark from "@/components/bits/ClickSpark";
import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { About, Contact, Experience, Footer, Skills } from "@/components/portfolio/Sections";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <ClickSpark sparkColor="#7fb2ff" sparkCount={10} sparkRadius={26}>
        <main id="main">
          <Hero />
          <About />
          <Projects />
          <Experience />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </ClickSpark>
    </MotionConfig>
  );
}
