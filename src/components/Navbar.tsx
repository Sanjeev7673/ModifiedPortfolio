import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { Menu, X } from 'lucide-react';

type PortfolioTheme = 'paper' | 'night';
type RopeDrag = {
  x: number;
  y: number;
  left: number;
  top: number;
  width: number;
  height: number;
  deltaX: number;
  deltaY: number;
};

const links = [
  ['home', 'Home'],
  ['about', 'About'],
  ['expertise', 'Expertise'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['contact', 'Contact'],
];

function readSavedTheme(): PortfolioTheme {
  try {
    return window.localStorage.getItem('portfolio-theme') === 'night' ? 'night' : 'paper';
  } catch {
    return 'paper';
  }
}

function getLocalTime() {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata',
  }).format(new Date());
}

function createPendulumTween(pendulum: HTMLSpanElement) {
  return gsap.to(pendulum, {
    rotation: 1.5,
    duration: 2.8,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut',
    transformOrigin: '50% 0%',
  });
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState(getLocalTime);
  const [theme, setTheme] = useState<PortfolioTheme>(readSavedTheme);
  const [dragging, setDragging] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pendulumRef = useRef<HTMLSpanElement>(null);
  const ropePathRef = useRef<SVGPathElement>(null);
  const ropeShadowRef = useRef<SVGPathElement>(null);
  const splashRef = useRef<HTMLDivElement>(null);
  const pendulumTweenRef = useRef<gsap.core.Tween | null>(null);
  const dragStartRef = useRef<RopeDrag | null>(null);
  const dragBaseThemeRef = useRef<PortfolioTheme>('paper');
  const splashProgressRef = useRef(0);
  const didDragRef = useRef(false);
  const ignoreClickUntilRef = useRef(0);

  useEffect(() => {
    const timer = window.setInterval(() => setTime(getLocalTime()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > window.innerHeight * 0.55);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, []);

  useEffect(() => {
    const pendulum = pendulumRef.current;
    if (!pendulum || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    pendulumTweenRef.current = createPendulumTween(pendulum);
    return () => { pendulumTweenRef.current?.kill(); };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      // The in-memory theme still works when storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);

  function updateSplash(progress: number, x: number, y: number, previewTheme: PortfolioTheme) {
    const splash = splashRef.current;
    const safeProgress = gsap.utils.clamp(0, 1, progress);
    splashProgressRef.current = safeProgress;
    if (!splash) return;
    const radius = Math.hypot(window.innerWidth, window.innerHeight) * 1.1 * safeProgress;
    splash.classList.toggle('is-night', previewTheme === 'night');
    splash.classList.toggle('is-active', safeProgress > 0.005);
    splash.style.setProperty('--splash-x', `${x}px`);
    splash.style.setProperty('--splash-y', `${y}px`);
    splash.style.setProperty('--splash-diameter', `${radius * 2}px`);
    splash.style.clipPath = `circle(${radius}px at ${x}px ${y}px)`;
  }

  function drawRope(deltaX: number, deltaY: number) {
    const ropePath = ropePathRef.current;
    const ropeShadow = ropeShadowRef.current;
    const ropeSvg = ropePath?.ownerSVGElement;
    if (!ropePath || !ropeShadow || !ropeSvg) return;
    const svgBounds = ropeSvg.getBoundingClientRect();
    const viewHeight = 320;
    const pullX = deltaX * 44 / Math.max(1, svgBounds.width);
    const pullY = deltaY * viewHeight / Math.max(1, svgBounds.height);
    const controlOneX = 22 + pullX * 0.06;
    const controlTwoX = 22 + pullX * 0.78;
    const path = `M 22 0 C ${controlOneX} ${viewHeight * 0.34}, ${controlTwoX} ${viewHeight * 0.72 + pullY * 0.46}, ${22 + pullX} ${viewHeight + pullY}`;
    ropePath.setAttribute('d', path);
    ropeShadow.setAttribute('d', path);
    ropeSvg.querySelectorAll('.rope-twist').forEach(strand => strand.setAttribute('d', path));
  }

  function finishRopeDrag(didDrag: boolean) {
    const drag = dragStartRef.current;
    dragStartRef.current = null;
    setDragging(false);
    if (didDrag) ignoreClickUntilRef.current = performance.now() + 250;

    const baseTheme = dragBaseThemeRef.current;
    const previewTheme = baseTheme === 'paper' ? 'night' : 'paper';
    if (didDrag && drag && splashProgressRef.current > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const returnMotion = { progress: 1 };
      const initialSplash = splashProgressRef.current;
      const committedTheme = initialSplash >= 0.45 ? previewTheme : baseTheme;
      setTheme(committedTheme);
      gsap.to(returnMotion, {
        progress: 0,
        duration: 0.72,
        ease: 'elastic.out(1, 0.65)',
        onUpdate: () => {
          const progress = returnMotion.progress;
          
          drawRope(drag.deltaX * progress, drag.deltaY * progress);
          if (pendulumRef.current) gsap.set(pendulumRef.current, { x: drag.deltaX * progress, y: drag.deltaY * progress, rotation: drag.deltaX * progress * 0.15 });
          updateSplash(initialSplash * progress, drag.x + drag.deltaX * progress, drag.y + drag.deltaY * progress, previewTheme);
        },
        onComplete: () => {
          setTheme(committedTheme);
          drawRope(0, 0);
          if (pendulumRef.current) gsap.set(pendulumRef.current, { x: 0, y: 0, rotation: 0 });
          updateSplash(0, drag.x, drag.y, baseTheme);
        },
      });
    } else {
      if (didDrag) setTheme(drag && Math.hypot(drag.deltaX, drag.deltaY) > 53 ? previewTheme : baseTheme);
      drawRope(0, 0);
      if (pendulumRef.current) gsap.set(pendulumRef.current, { x: 0, y: 0, rotation: 0 });
      updateSplash(0, drag?.x ?? 0, drag?.y ?? 0, baseTheme);
    }

    const pendulum = pendulumRef.current;
    if (!pendulum) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(pendulum, { rotation: 0 });
      return;
    }
    pendulumTweenRef.current?.kill();
    pendulumTweenRef.current = gsap.to(pendulum, {
      rotation: 0,
      duration: 0.38,
      ease: 'back.out(1.7)',
      onComplete: () => { pendulumTweenRef.current = createPendulumTween(pendulum); },
    });
  }

  function handleRopePointerDown(event: PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const bounds = event.currentTarget.getBoundingClientRect();
    dragBaseThemeRef.current = theme;
    dragStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      left: bounds.left,
      top: bounds.top,
      width: bounds.width,
      height: bounds.height,
      deltaX: 0,
      deltaY: 0,
    };
    didDragRef.current = false;
    updateSplash(0, event.clientX, event.clientY, theme);
    if (pendulumRef.current) gsap.killTweensOf(pendulumRef.current);
    pendulumTweenRef.current?.pause();
  }

  function handleRopePointerMove(event: PointerEvent<HTMLButtonElement>) {
    const drag = dragStartRef.current;
    const pendulum = pendulumRef.current;
    if (!drag || !pendulum) return;
    const deltaX = event.clientX - drag.x;
    const deltaY = event.clientY - drag.y;
    if (Math.abs(deltaX) + Math.abs(deltaY) < 5) return;

    didDragRef.current = true;
    setDragging(true);
    drag.deltaX = gsap.utils.clamp(-Math.min(280, drag.left), Math.min(280, window.innerWidth - drag.left - drag.width), deltaX);
    drag.deltaY = gsap.utils.clamp(-Math.min(140, drag.height * .4), 180, deltaY);
    drawRope(drag.deltaX, drag.deltaY);
    gsap.set(pendulum, { x: drag.deltaX, y: drag.deltaY, rotation: gsap.utils.clamp(-2, 2, drag.deltaX * 0.15) });

    const progress = gsap.utils.clamp(0, 1, Math.max(0, Math.hypot(drag.deltaX, drag.deltaY) - 8) / 100);
    const previewTheme = dragBaseThemeRef.current === 'paper' ? 'night' : 'paper';
    updateSplash(progress, event.clientX, event.clientY, previewTheme);
    
  }

  function handleRopeClick() {
    if (performance.now() < ignoreClickUntilRef.current) return;
    setTheme((current) => current === 'paper' ? 'night' : 'paper');
  }

  function handleRopeKeyDown(event: ReactKeyboardEvent<HTMLButtonElement>) {
    if (event.key === 'ArrowDown' || event.key === 'End') {
      event.preventDefault();
      setTheme('night');
    } else if (event.key === 'ArrowUp' || event.key === 'Home') {
      event.preventDefault();
      setTheme('paper');
    }
  }

  return (
    <>
      <motion.header className="site-header" initial={{ y: -16, opacity: 1 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.04, duration: 0.62, ease: [0.22, 1, 0.36, 1] }}>
        <button className="menu-trigger" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="site-menu">
          {open ? <X size={15} /> : <Menu size={15} />}<span>{open ? 'CLOSE' : 'MENU'}</span>
        </button>
        <a className="header-mark" href="#home" aria-label="Sanjeev Kesavan, home">SK<span>.</span></a>
        <div className="local-clock"><span>LOCAL TIME</span><strong>{time}</strong></div>
        <button
          className={`hanging-cord ${scrolled ? 'is-scrolled' : ''} ${dragging ? 'is-dragging' : ''}`}
          type="button"
          aria-label={`Theme is ${theme === 'paper' ? 'paper' : 'charcoal'}. Pull in any direction or click to toggle.`}
          aria-pressed={theme === 'night'}
          title="Pull down or click to toggle"
          onPointerDown={handleRopePointerDown}
          onPointerMove={handleRopePointerMove}
          onPointerUp={() => finishRopeDrag(didDragRef.current)}
          onPointerCancel={() => finishRopeDrag(didDragRef.current)}
          onClick={handleRopeClick}
          onKeyDown={handleRopeKeyDown}
        >
          <svg className="rope-svg" viewBox="0 0 44 320" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="rope-braid" x1="18" y1="0" x2="27" y2="320" gradientUnits="userSpaceOnUse"><stop stopColor="#b7a283" /><stop offset=".24" stopColor="#65543e" /><stop offset=".52" stopColor="#d0bd9b" /><stop offset=".77" stopColor="#79664c" /><stop offset="1" stopColor="#b39a73" /></linearGradient></defs>
            <path ref={ropeShadowRef} className="rope-shadow" d="M22 0 C22 100 22 230 22 320" />
            <path ref={ropePathRef} className="rope-strand" d="M22 0 C22 100 22 230 22 320" />
            <path className="rope-twist" d="M22 0 C22 100 22 230 22 320" />
            <path className="rope-twist rope-twist-dark" d="M22 0 C22 100 22 230 22 320" />
          </svg>
          <span ref={pendulumRef} className="pendulum" aria-hidden="true"><i /></span>
        </button>
      </motion.header>
      <div ref={splashRef} className="theme-splash" aria-hidden="true" />
      <nav id="site-menu" className={`menu-overlay ${open ? 'is-open' : ''}`} aria-label="Main navigation" aria-hidden={!open} inert={!open}>
        <p className="menu-eyebrow">SANJEEV KESAVAN <span>·</span> PORTFOLIO</p>
        <div className="menu-link-list">
          {links.map(([id, label], index) => <a href={`#${id}`} key={id} onClick={() => setOpen(false)}><span>{`0${index + 1}`}</span>{label}<i>↗</i></a>)}
        </div>
        <p className="menu-location">COIMBATORE, INDIA <span>·</span> BE CSE, 2028</p>
      </nav>
    </>
  );
}
