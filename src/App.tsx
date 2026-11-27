import { useEffect, useRef } from "react";
import { useHomepageMotion } from "./utils/homepageMotion";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import TrustedBrands from "./components/TrustedBrands";
import Navbar from "./components/Navbar";
import Process from "./components/Process";
import Projects from "./components/Projects";
import Services from "./components/Services";
import { handleSectionNavigation, initializeRootScroll } from "./utils/sectionNavigation";

export default function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  useHomepageMotion(rootRef);
  useEffect(() => initializeRootScroll(), []);

  return (
    <div ref={rootRef} className="home-redesign min-h-screen">
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          handleSectionNavigation(event, { focusTarget: true });
        }}
      >
        Skip to main content
      </a>
      <Navbar appearance="stitch" />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <TrustedBrands />
        <Projects appearance="stitch" />
        <About />
        <Experience />
        <Services />
        <Process />
        <Contact />
      </main>
      <Footer appearance="stitch" />
    </div>
  );
}
