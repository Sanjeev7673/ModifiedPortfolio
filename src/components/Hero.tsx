import { useEffect, useState, type PointerEvent } from 'react';
import './PortraitReveal.css';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { profile, roles } from '../data/portfolio';
import { moveMagneticTarget, resetMagneticTarget } from '../lib/magnetic';

const dateFormat=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',day:'2-digit',month:'short',year:'numeric'});
const timeFormat=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
function LocalClock(){const [now,setNow]=useState(()=>new Date());useEffect(()=>{const update=()=>setNow(new Date());const timer=window.setInterval(update,1000);document.addEventListener('visibilitychange',update);return()=>{window.clearInterval(timer);document.removeEventListener('visibilitychange',update)}},[]);return <time className="hero-local-clock" dateTime={now.toISOString()} aria-label="Current date and time in Coimbatore"><span>{dateFormat.format(now).toUpperCase()}</span><span>{timeFormat.format(now)} IST</span></time>}
export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [introSettled, setIntroSettled] = useState(false);
  const [portraitError, setPortraitError] = useState(false);
  const [portraitLoaded, setPortraitLoaded] = useState(false);
  const reduceMotion = useReducedMotion();
  const showPortrait = __PROFILE_IMAGE_AVAILABLE__ && !portraitError;

  useEffect(() => {
    const timer = window.setInterval(() => {
      if(reduceMotion || document.hidden || document.querySelector('.hero-role:hover, .hero-role:focus-within')) return;
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  useEffect(() => {
    let timer: number | undefined;
    const settleWhenHidden = () => {
      if (document.visibilityState === 'hidden') {
        if (timer !== undefined) window.clearTimeout(timer);
        setIntroSettled(true);
      }
    };
    if (document.visibilityState === 'hidden' || reduceMotion) setIntroSettled(true);
    else timer = window.setTimeout(() => setIntroSettled(true), 1900);
    document.addEventListener('visibilitychange', settleWhenHidden);
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', settleWhenHidden);
    };
  }, [reduceMotion]);

  const reveal = (event: PointerEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--reveal-x', (event.clientX - rect.left) + 'px');
    el.style.setProperty('--reveal-y', (event.clientY - rect.top) + 'px');
    el.dataset.reveal = 'true';
  };
  const hideReveal = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.dataset.reveal = 'false';
  };

  return (
    <section className={`hero ${introSettled ? 'is-entered' : ''}`} id="home" aria-labelledby="hero-title">
      <motion.div className="hero-wash" aria-hidden="true" initial={{ scaleX: reduceMotion ? 1 : 0.84 }} animate={{ scaleX: 1 }} transition={{ duration: reduceMotion ? 0 : 1.25, ease: [0.22, 1, 0.36, 1] }} />
      <div className="hero-copy">
        <motion.p className="hero-status" initial={{ opacity: 1, y: reduceMotion ? 0 : 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.12, duration: reduceMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}>
          <span className="status-dot" /> COIMBATORE · BE CSE
        </motion.p>
        <h1 id="hero-title">
          <motion.span className="hero-heading-line" initial={{ opacity: 1, y: reduceMotion ? 0 : 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.24, duration: reduceMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}>Hello, I&apos;m</motion.span>
          <motion.span className="hero-heading-line hero-heading-second" initial={{ opacity: 1, y: reduceMotion ? 0 : 32 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.38, duration: reduceMotion ? 0 : 0.78, ease: [0.22, 1, 0.36, 1] }}>Sanjeev.</motion.span>
        </h1>
        <span className="sr-only">{roles.join(", ")}</span><div className="hero-role">
          <span className="hero-role-prefix">I AM A</span>
          <motion.span
            className="role-ticket"
            key={roles[roleIndex]}
            initial={{ opacity: 1, y: reduceMotion ? 0 : 18, rotate: reduceMotion ? 0 : -2, scale: reduceMotion ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ delay: reduceMotion ? 0 : 0.52, duration: reduceMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <span className="ticket-loops" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></span>
            <strong>{roles[roleIndex]}</strong>
            <small>{String(roleIndex + 1).padStart(2, '0')} / 0{roles.length}</small>
          </motion.span>
        </div>
        <motion.p className="hero-introduction" initial={{ opacity: 1, y: reduceMotion ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.72, duration: reduceMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}>
          {profile.introduction}
        </motion.p>
        <motion.p className="hero-support" initial={{ opacity: 1, y: reduceMotion ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.84, duration: reduceMotion ? 0 : 0.55 }}>From interface to infrastructure.</motion.p>
        <div className="hero-actions">
          <motion.a className="pill-button pill-dark" href="#projects" onPointerMove={moveMagneticTarget} onPointerLeave={resetMagneticTarget} initial={{ opacity: 1, y: reduceMotion ? 0 : 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 0.98, duration: reduceMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}>See my work <span><ArrowRight size={16} /></span></motion.a>
          <motion.a className="pill-button pill-light" href="#contact" onPointerMove={moveMagneticTarget} onPointerLeave={resetMagneticTarget} initial={{ opacity: 1, y: reduceMotion ? 0 : 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 1.1, duration: reduceMotion ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}>Let&apos;s talk <ArrowUpRight size={15} /></motion.a>
        </div>
        <motion.a className="hero-scroll" href="#about" initial={{ opacity: 1, y: 9 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.22, duration: 0.45 }}>MEET THE BUILDER <ArrowDown size={13} /></motion.a>
      </div>

      <motion.div className="portrait-column" initial={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' }} animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' }} transition={{ delay: reduceMotion ? 0 : 0.28, duration: reduceMotion ? 0 : 1.15, ease: [0.22, 1, 0.36, 1] }}>
        {showPortrait ? (
          <div className={`portrait-image-frame portrait-reveal ${portraitLoaded ? 'is-loaded' : ''}`} onPointerMove={reveal} onPointerDown={reveal} onPointerLeave={hideReveal} onPointerCancel={hideReveal} onPointerUp={event => { if (event.pointerType !== 'mouse') hideReveal(event); }}>
            {/* Replace public/images/sanjeev-profile.png with your portrait and keep this filename. */}
            <img className="portrait-image" src="/images/sanjeev-profile.png" alt="Sanjeev Kesavan" loading="eager" decoding="auto" fetchPriority="high" onLoad={() => setPortraitLoaded(true)} onError={() => setPortraitError(true)} />
            <div className="portrait-colour-layer" aria-hidden="true"><img className="portrait-image portrait-colour" src="/images/sanjeev-profile.png" alt="" draggable={false} /></div>
            
          </div>
        ) : (
          <div className="portrait-placeholder" role="img" aria-label="Portrait placeholder for Sanjeev Kesavan">
            <span className="portrait-corner corner-tl" /><span className="portrait-corner corner-tr" />
            <span className="portrait-corner corner-bl" /><span className="portrait-corner corner-br" />
            <div className="portrait-monogram">SK</div>
            <div className="portrait-placeholder-label"><span>PORTRAIT IMAGE SLOT</span><span>4 : 5</span></div>
            <span className="portrait-replace">Add /public/images/sanjeev-profile.png</span>
          </div>
        )}
        <div className="portrait-caption"><span>01 / COIMBATORE, INDIA</span><span>BE CSE · EXPECTED 2028</span></div>
        <span className="portrait-side-note">DIGITAL BUILDER <i>—</i> ALWAYS LEARNING</span>
      </motion.div>

      <div className="hero-bottomline"><span>FULL STACK · CLOUD · DEVOPS · AI</span><LocalClock/><span>01 <i /> 06</span></div>
    </section>
  );
}