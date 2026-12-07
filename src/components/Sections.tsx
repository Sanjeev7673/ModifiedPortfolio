import './TimelineResponsive.css';
import { useEffect, useRef, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { Globe } from './Globe';
import { experience, profile } from '../data/portfolio';


export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const projectNumber = Number(className.match(/project-entry-(\d+)/)?.[1] ?? 0);
  const timelineNumber = Number(className.match(/timeline-item-(\d+)/)?.[1] ?? 0);
  const staggerDelay = projectNumber ? ((projectNumber - 1) % 3) * 0.075 : timelineNumber ? ((timelineNumber - 1) % 3) * 0.07 : 0;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 1, y: 8 }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.68, delay: staggerDelay, ease: [0.2, 0.7, 0.2, 1] }}
    >{children}</motion.div>
  );
}

export function About() {
  return (
    <section className="about-section paper-section" id="about">
      <div className="section-shell">
        <Reveal className="section-kicker"><span>01</span> / A LITTLE ABOUT ME</Reveal>
        <div className="about-grid">
          <Reveal><h2 className="editorial-heading">Code with curiosity.<br /><em>Build with purpose.</em></h2></Reveal>
          <Reveal className="about-copy">
            <p className="about-lede">{profile.introduction}</p>
            <p>I&apos;m pursuing a BE in Computer Science and Engineering at SNS College of Technology, Coimbatore. My focus is on building practical digital products and growing across full stack development, cloud, DevOps and AI.</p>
            <div className="education-note"><span>EDUCATION</span><strong>BE Computer Science &amp; Engineering</strong><span>SNS College of Technology · CGPA 8.34 / 10</span><span>EXPECTED GRADUATION · APRIL 2028</span></div>
          </Reveal>
        </div>
        <div className="pt-location"><div><span className="pt-kicker">LOCATION / INDIA</span><h3>Rooted in<br/><em>Coimbatore.</em></h3><p>Building from Tamil Nadu, India.</p></div><Globe/></div><div className="about-bottomline"><span>FROM INTERFACE TO INFRASTRUCTURE.</span><a href="#expertise">EXPLORE MY EXPERTISE <ArrowDownRight size={14} /></a></div>
      </div>
    </section>
  );
}

export { Projects } from './ContinuousBlueprint';

export function Experience() {
  const timelineRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = timelineRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([{gsap}, {ScrollTrigger}]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.timeline-row').forEach((row) => {
        const rule = row.querySelector<HTMLElement>('.timeline-progress-rule');
        const year = row.querySelector<HTMLElement>('.timeline-year');
        if (rule) {
          gsap.fromTo(rule, { scaleX: 0 }, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: row, start: 'top 88%', end: 'center 58%', scrub: 0.55 },
          });
        }
        if (year) {
          gsap.fromTo(year, { x: -14 }, {
            x: 0,
            ease: 'none',
            scrollTrigger: { trigger: row, start: 'top 88%', end: 'top 55%', scrub: 0.5 },
          });
        }
        ScrollTrigger.create({
          trigger: row,
          start: 'top 68%',
          end: 'bottom 34%',
          onToggle: ({ isActive }) => row.classList.toggle('is-current', isActive),
        });
      });
    }, root);
        cleanup = () => context.revert();
      }).catch(() => { /* Static timeline remains readable if animation loading fails. */ });
    }, {rootMargin: '600px 0px'});
    observer.observe(root);
    return () => { cancelled = true; observer.disconnect(); cleanup?.(); };
  }, []);

  return (
    <section ref={timelineRef} className="experience-section paper-section" id="experience">
      <div className="section-shell">
        <Reveal className="section-kicker"><span>04</span> / EXPERIENCE &amp; EDUCATION</Reveal>
        <Reveal><h2 className="editorial-heading timeline-heading">Built through<br /><em>experience.</em></h2></Reveal>
        <div className="timeline-list capability-progression">
          {experience.map((item, index) => <Reveal key={`${item.period}-${item.role}`} className={`timeline-reveal timeline-item-${index + 1}`}><article className="timeline-row"><p className="timeline-year">{item.year}</p><div className="timeline-body"><p className="timeline-period">{item.period}</p><h3>{item.role}</h3><p className="timeline-company">{item.company}</p></div><span className="timeline-count">{String(index + 1).padStart(2, '0')}</span><span className="timeline-progress-rule" aria-hidden="true" /></article></Reveal>)}
        </div>
      </div>
    </section>
  );
}


export { Achievements } from './RecognitionMuseum';
