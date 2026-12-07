import { useEffect, useState, useRef, type PointerEvent } from 'react';
import './PortraitReveal.css';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { profile, roles } from '../data/portfolio';
import { moveMagneticTarget, resetMagneticTarget } from '../lib/magnetic';

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [introSettled, setIntroSettled] = useState(false);
  const [portraitError, setPortraitError] = useState(false);
  const [portraitLoaded, setPortraitLoaded] = useState(false);
  const revealFrame = useRef<number | null>(null);
  useEffect(() => () => { if (revealFrame.current !== null) cancelAnimationFrame(revealFrame.current); }, []);
  const reduceMotion = useReducedMotion();
  const showPortrait = __PROFILE_IMAGE_AVAILABLE__ && !portraitError;

  useEffect(() => {
    const timer = window.setInterval(() => {
      if(!introSettled || reduceMotion || document.hidden || document.querySelector('.hero-role:hover, .hero-role:focus-within')) return;
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [reduceMotion, introSettled]);

  useEffect(() => {
    let timer: number | undefined;
    const settleWhenHidden = () => {
      if (document.visibilityState === 'hidden') {
        if (timer !== undefined) window.clearTimeout(timer);
        setIntroSettled(true);
      }
    };
    if (document.visibilityState === 'hidden' || reduceMotion) setIntroSettled(true);
    else timer = window.setTimeout(() => setIntroSettled(true), portraitLoaded || !showPortrait ? 1900 : 5000);
    document.addEventListener('visibilitychange', settleWhenHidden);
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', settleWhenHidden);
    };
  }, [reduceMotion, portraitLoaded, showPortrait]);

  const reveal = (event: PointerEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    const {clientX, clientY} = event;
    if (revealFrame.current !== null) cancelAnimationFrame(revealFrame.current);
    revealFrame.current = requestAnimationFrame(() => {
      revealFrame.current = null;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--reveal-x', (clientX - rect.left) + 'px');
      el.style.setProperty('--reveal-y', (clientY - rect.top) + 'px');
      el.dataset.reveal = 'true';
    });
  };
  const hideReveal = (event: PointerEvent<HTMLDivElement>) => {
    if (revealFrame.current !== null) { cancelAnimationFrame(revealFrame.current); revealFrame.current = null; }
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
<button className="pill-button pill-light" onClick={()=>window.dispatchEvent(new CustomEvent("portfolio-tool",{detail:"Resume"}))}>View resume ↗</button>
        </div>
        <motion.a className="hero-scroll" href="#about" initial={{ opacity: 1, y: reduceMotion ? 0 : 9 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduceMotion ? 0 : 1.22, duration: reduceMotion ? 0 : 0.45 }}>MEET THE BUILDER <ArrowDown size={13} /></motion.a>
      </div>

      <motion.div className="portrait-column" initial={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' }} animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' }} transition={{ delay: reduceMotion ? 0 : 0.28, duration: reduceMotion ? 0 : 1.15, ease: [0.22, 1, 0.36, 1] }}>
        {showPortrait ? (
          <div className={`portrait-image-frame portrait-reveal ${portraitLoaded ? 'is-loaded' : ''}`} onPointerMove={reveal} onPointerDown={reveal} onPointerLeave={hideReveal} onPointerCancel={hideReveal} onPointerUp={event => { if (event.pointerType !== 'mouse') hideReveal(event); }}>
            {/* Replace public/images/sanjeev-profile.png with your portrait and keep this filename. */}
            <img className="portrait-image" src="/images/sanjeev-profile-1280.webp" srcSet="/images/sanjeev-profile-640.webp 640w, /images/sanjeev-profile-1280.webp 1280w" sizes="(max-width: 767px) 330px, 477px" alt="Sanjeev Kesavan" loading="eager" decoding="async" fetchPriority="high" onLoad={() => setPortraitLoaded(true)} onError={() => setPortraitError(true)} />
            <div className="portrait-colour-layer" aria-hidden="true"><img className="portrait-image portrait-colour" src="/images/sanjeev-profile-1280.webp" srcSet="/images/sanjeev-profile-640.webp 640w, /images/sanjeev-profile-1280.webp 1280w" sizes="(max-width: 767px) 330px, 477px" alt="" draggable={false} /></div>
            
          </div>
        ) : (
          <div className="portrait-placeholder" role="img" aria-label="Portrait placeholder for Sanjeev Kesavan">
            <span className="portrait-corner corner-tl" /><span className="portrait-corner corner-tr" />
            <span className="portrait-corner corner-bl" /><span className="portrait-corner corner-br" />
            <div className="portrait-monogram">SK</div>
            <div className="portrait-placeholder-label"><span>PORTRAIT</span><span>4 : 5</span></div>
            <span className="portrait-replace">Sanjeev Kesavan</span>
          </div>
        )}
        <div className="portrait-caption"><span>01 / COIMBATORE, INDIA</span><span>BE CSE · EXPECTED 2028</span></div>
        <span className="portrait-side-note">DIGITAL BUILDER <i>—</i> ALWAYS LEARNING</span>
      </motion.div>

      <div className="hero-bottomline"><span>FULL STACK · CLOUD · DEVOPS · AI</span><span>01 <i /> 06</span></div>
    </section>
  );
}