import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import './CinematicIntro.css';

export function CinematicIntro() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(() => { try { return !localStorage.getItem('sk-intro-seen'); } catch { return true; } });
  const close = () => { setOpen(false); try { sessionStorage.setItem('sk-intro-seen','1'); } catch {} };
  useEffect(() => {
    if (!open) return;
    if (reduced) { close(); return; }
    const timer = window.setTimeout(close, 1900);
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', key);
    return () => { window.clearTimeout(timer); window.removeEventListener('keydown', key); };
  }, [open, reduced]);
  return <AnimatePresence>{open && !reduced && <motion.div className="sk-intro sk-intro-nonblocking" initial={{opacity:1}} exit={{opacity:0, scale:1.03}} transition={{duration:.25}} aria-label="Portfolio introduction">
    <div className="sk-intro-particles" aria-hidden="true">{Array.from({length:24},(_,i)=><i key={i} style={{left:((i*37)%100)+'%',top:((i*61)%100)+'%',animationDelay:-(i%7)*.43+'s'}} />)}</div>
    <motion.div className="sk-intro-card" initial={{rotateY:-65,rotateX:12,scale:.72,opacity:0}} animate={{rotateY:[-65,12,-8,0],rotateX:[12,-5,3,0],scale:[.72,1,1,1],opacity:1}} transition={{duration:1.5,ease:'easeOut'}}>
      <div className="sk-intro-photo"><img src="/images/sanjeev-profile.jpg" alt="Sanjeev Kesavan" /></div>
      <div className="sk-intro-label"><small>THE DIGITAL BUILDER / 01</small><strong>SANJEEV<br/>KESAVAN</strong><span>FULL STACK · CLOUD · DEVOPS · AI</span></div>
      <div className="sk-intro-shine" aria-hidden="true"/>
    </motion.div>
    <button className="sk-intro-skip" onClick={close}>Skip intro →</button>
  </motion.div>}</AnimatePresence>;
}
