import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { doorSkills } from '../data/portfolio';
import { Reveal } from './Sections';

export function DoorExperience() {
  const [hoveredDoor, setHoveredDoor] = useState<number | null>(null);
  const [selectedDoor, setSelectedDoor] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (selectedDoor === null) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelectedDoor(null); };
    window.addEventListener('keydown', key);
    return () => { document.body.style.overflow = previous; window.removeEventListener('keydown', key); triggerRef.current?.focus(); };
  }, [selectedDoor]);
  const activeDoor = selectedDoor === null ? null : doorSkills[selectedDoor];

  return (
    <section className="expertise-section paper-section" id="expertise">
      <div className="section-shell">
        <Reveal className="section-kicker"><span>02</span> / EXPERTISE</Reveal>
        <Reveal className="doors-intro">
          <h2>Magic happens<br /><em>behind the doors.</em></h2>
          <p>Five paths I&apos;m exploring through study, practice and projects.</p>
        </Reveal>
        <div className="door-track" aria-label="Explore skill categories">
          {doorSkills.map((door, index) => {
            const isOpen = hoveredDoor === index || selectedDoor === index;
            return (
              <button
                className={`door-button door-${door.theme} ${isOpen ? 'is-open' : ''} ${selectedDoor === index ? 'is-selected' : ''}`}
                type="button"
                key={door.title}
                aria-pressed={selectedDoor === index}
                aria-label={`${selectedDoor === index ? 'Close' : 'Open'} ${door.title} skills`}
                aria-controls="door-detail"
                onPointerEnter={() => setHoveredDoor(index)}
                onPointerLeave={() => setHoveredDoor(null)}
                onFocus={() => setHoveredDoor(index)}
                onBlur={() => setHoveredDoor(null)}
                onClick={event => { const r = event.currentTarget.getBoundingClientRect(); triggerRef.current = event.currentTarget; setOrigin({x:r.left+r.width/2-window.innerWidth/2,y:r.top+r.height/2-window.innerHeight/2}); setSelectedDoor(index); }}
              >
                <span className="door-frame">
                  <span className="door-backdrop"><span>{door.description}</span></span>
                  <span className="door-leaf"><span className="door-plaque">{door.title}</span><span className="door-handle"><i /></span><span className="door-number">0{index + 1}</span></span>
                </span>
                <span className="door-caption"><span>{door.title}</span><ArrowUpRight size={14} /></span>
              </button>
            );
          })}
        </div>
        <AnimatePresence>
          {activeDoor && selectedDoor !== null && (
            <motion.div className="door-journey" role="dialog" aria-modal="true" aria-label={activeDoor.title} initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:reduced?0:.35}}>
              <motion.div className="door-journey-room" initial={reduced?{opacity:1}:{x:origin.x,y:origin.y,scale:.16,opacity:0}} animate={{x:0,y:0,scale:1,opacity:1}} exit={{opacity:0,scale:reduced?1:.85}} transition={{duration:reduced?0:.85,delay:reduced?0:.25,ease:[.22,1,.36,1]}}>
                <button ref={closeRef} className="door-journey-back" onClick={()=>setSelectedDoor(null)} onKeyDown={e=>{if(e.key==='Tab'){e.preventDefault();closeRef.current?.focus();}}}>← Back to doors</button>
                <motion.div id="door-detail" className="door-detail-panel" initial={{opacity:0,y:reduced?0:24}} animate={{opacity:1,y:0}} transition={{delay:reduced?0:.8,duration:reduced?0:.4}}>
                  <div><p>BEHIND DOOR 0{selectedDoor+1}</p><h3>{activeDoor.title}</h3><span>{activeDoor.description}</span></div>
                  <div className="door-skills">{activeDoor.skills.map((skill,index)=><motion.span key={skill} initial={{opacity:0,y:reduced?0:12}} animate={{opacity:1,y:0}} transition={{delay:reduced?0:.95+index*.07}}>{skill}</motion.span>)}</div>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="door-scroll-hint"><span>SELECT A DOOR TO EXPLORE</span><span>01 — 05 <ArrowUpRight size={12} /></span></div>
      </div>
    </section>
  );
}
