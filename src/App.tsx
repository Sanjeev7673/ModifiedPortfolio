import { CinematicIntro } from './components/CinematicIntro';
import { MotionConfig } from 'framer-motion';
import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { About, Achievements, Experience, Projects } from './components/Sections';
import { DoorExperience } from './components/DoorExperience';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CinematicIntro />
      <Navbar />
      <main>
        <Hero />
        <About />
        <DoorExperience />
        <Projects />
        <Experience />
        <Achievements />
      </main>
      <Contact />
      <a className="floating-contact" href="#contact" aria-label="Jump to contact">
        <span className="floating-contact-dot" /> Let&apos;s talk
      </a>
    </MotionConfig>
  );
}