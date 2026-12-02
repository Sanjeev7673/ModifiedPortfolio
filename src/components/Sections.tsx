import './ProjectLab.css';
import { ProjectLab } from './ProjectLab';
import { ProjectMotion } from './ProjectMotion';
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight, Github, X } from 'lucide-react';
import { experience, projects, profile } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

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
        <div className="about-bottomline"><span>FROM INTERFACE TO INFRASTRUCTURE.</span><a href="#expertise">EXPLORE MY EXPERTISE <ArrowDownRight size={14} /></a></div>
      </div>
    </section>
  );
}

export function Projects() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const selected = projects.find((project) => project.title === expanded);
  const reduceMotion = useReducedMotion();
  const [current,setCurrent]=useState('01');
  useEffect(()=>{const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)setCurrent(entry.target.id.replace('project-',''))},{rootMargin:'-20% 0px -40% 0px'});document.querySelectorAll('#projects article[id]').forEach(el=>observer.observe(el));return()=>observer.disconnect()},[]);

  function movePreview(event: PointerEvent<HTMLButtonElement>) {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left - bounds.width / 2) * 0.012;
    const y = (event.clientY - bounds.top - bounds.height / 2) * 0.012;
    event.currentTarget.style.setProperty('--shift-x', `${x}px`);
    event.currentTarget.style.setProperty('--lens-x', `${event.clientX-bounds.left}px`);
    event.currentTarget.style.setProperty('--lens-y', `${event.clientY-bounds.top}px`);
    event.currentTarget.style.setProperty('--tilt', `${x*.25}deg`);
    event.currentTarget.style.setProperty('--shift-y', `${y}px`);
  }

  function resetPreview(event: PointerEvent<HTMLButtonElement>) {
    event.currentTarget.style.setProperty('--shift-x', '0px');
    event.currentTarget.style.removeProperty('--tilt');
    event.currentTarget.style.setProperty('--shift-y', '0px');
  }

  return (
    <section className="projects-section paper-section" id="projects">
      <div className="section-shell">
        <Reveal className="section-kicker"><span>03</span> / SELECTED PROJECTS</Reveal>
        <div className="projects-heading-row"><Reveal><h2 className="editorial-heading">From blueprint<br /><em>to reality.</em></h2></Reveal><Reveal className="projects-intro"><p>Projects across AI, applications, cloud and interactive experiences.</p><span>EXPLORE THE BUILDS <ArrowDownRight size={14} /></span></Reveal></div>
        <nav className="project-rail" aria-label="Project navigation">{projects.map(p=><a key={p.number} href={"#project-"+p.number} aria-current={current===p.number?"location":undefined}>{p.number}<span>{p.title}</span></a>)}</nav><div className="project-list">
          {projects.map((project, index) => (
            <Reveal key={project.number} className={`project-entry project-entry-${index + 1}`}>
              <article id={`project-${project.number}`} className={`project-item ${expanded === project.title ? 'is-expanded' : ''}`}>
                <motion.button className="project-preview" type="button" onClick={() => setExpanded(expanded === project.title ? null : project.title)} onPointerMove={movePreview} onPointerLeave={resetPreview} initial={{ clipPath: 'inset(0% 0% 0% 0%)' }} whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: reduceMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }} aria-expanded={expanded === project.title} aria-controls={`project-detail-${project.number}`}>
                  <img src={__PROJECT_PREVIEW_IMAGES__[project.number] ? project.image : project.fallbackImage} alt={`${project.title} ${project.category.toLowerCase()} preview`} loading={index===0?"eager":"lazy"} decoding="async" />
                  <ProjectMotion theme={project.theme}/><motion.span aria-hidden="true" className="project-build-layer" initial={{opacity:0}} whileInView={{opacity:[0,.8,0]}} viewport={{once:true}} transition={{duration:reduceMotion?0:1.4}}><svg viewBox="0 0 240 120" preserveAspectRatio="none"><motion.path d="M12 12H228V108H12ZM12 60H228M120 12V108M12 12L228 108M228 12L12 108" fill="none" stroke="#b7e3ff" strokeWidth=".6" initial={{pathLength:reduceMotion?1:0}} whileInView={{pathLength:1}} viewport={{once:true}} transition={{duration:reduceMotion?0:1}}/></svg></motion.span><span className="project-xray" aria-hidden="true"><ProjectMotion theme={project.theme}/></span><span className="concept-label">{__PROJECT_PREVIEW_IMAGES__[project.number] ? "Project visual" : "Concept illustration"}</span><span className="preview-open">{expanded === project.title ? <X size={17} /> : <ArrowUpRight size={17} />}</span>
                </motion.button>
                <ProjectLab theme={project.theme}/>
                <div className="project-meta"><span>{project.category}</span><motion.span initial={{ opacity: 1, y: 7, scale: 0.94 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.42 }}>{project.number} / 06</motion.span></div>
                <div className="project-title-line"><h3>{project.title}</h3><button type="button" onClick={() => setExpanded(expanded === project.title ? null : project.title)} aria-expanded={expanded === project.title} aria-controls={`project-detail-${project.number}`}>{expanded === project.title ? 'CLOSE DETAILS' : 'VIEW DETAILS'} <ArrowUpRight size={14} /></button></div>
                {expanded === project.title && <div id={`project-detail-${project.number}`} className="project-detail">
                    <h4>Project overview</h4><p>{project.description}</p>{project.technologies.length>0&&<h4>Technology stack</h4>}
                    <div className="project-tech">{project.technologies.length ? project.technologies.map((technology,i) => <motion.span key={technology} initial={{y:reduceMotion?0:8}} animate={{y:0}} transition={{delay:reduceMotion?0:i*.06,type:"spring",stiffness:280}}>{technology}</motion.span>) : null}</div>
                    {project.href && <a className="verified-repo" href={project.href} target="_blank" rel="noreferrer"><Github size={15} /> VIEW GITHUB REPOSITORY <ArrowUpRight size={13} /></a>}
                  </div>}
              </article>
            </Reveal>
          ))}
        </div>
        <motion.div className="project-handoff" aria-hidden="true" initial={{scaleX:reduceMotion?1:0}} whileInView={{scaleX:1}} viewport={{once:true}} transition={{duration:reduceMotion?0:.8}}/>{selected && <span className="sr-only" aria-live="polite">Details expanded for {selected.title}</span>}
      </div>
    </section>
  );
}

export function Experience() {
  const timelineRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = timelineRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
    return () => context.revert();
  }, []);

  return (
    <section ref={timelineRef} className="experience-section paper-section" id="experience">
      <div className="section-shell">
        <Reveal className="section-kicker"><span>04</span> / EXPERIENCE &amp; EDUCATION</Reveal>
        <Reveal><h2 className="editorial-heading timeline-heading">Built through<br /><em>experience.</em></h2></Reveal>
        <div className="timeline-list capability-progression">
          {[...experience].reverse().map((item, index) => <Reveal key={`${item.period}-${item.role}`} className={`timeline-reveal timeline-item-${index + 1}`}><article className="timeline-row"><p className="timeline-year">{item.year}</p><div className="timeline-body"><p className="timeline-period">{item.period}</p><h3>{item.role}</h3><p className="timeline-company">{item.company}</p></div><span className="timeline-count">{String(index + 1).padStart(2, '0')}</span><span className="timeline-progress-rule" aria-hidden="true" /></article></Reveal>)}
        </div>
      </div>
    </section>
  );
}


export { Achievements } from './DryingLine';
