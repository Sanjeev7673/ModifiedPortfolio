import { IntroVideo } from './components/IntroVideo';
import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { PortfolioTools } from './components/PortfolioTools';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { EvidenceHub } from './components/EvidenceHub';
import { ResumePrint } from './components/ResumePrint';
import { CodingProfile } from './components/CodingProfile';
const About=lazy(()=>import('./components/Sections').then(m=>({default:m.About})));
const Projects=lazy(()=>import('./components/ContinuousBlueprint').then(m=>({default:m.Projects})));
const Experience=lazy(()=>import('./components/Sections').then(m=>({default:m.Experience})));
const Achievements=lazy(()=>import('./components/RecognitionMuseum').then(m=>({default:m.Achievements})));
const DoorExperience=lazy(()=>import('./components/DoorExperience').then(m=>({default:m.DoorExperience})));
const Contact=lazy(()=>import('./components/Contact').then(m=>({default:m.Contact})));
export default function App(){return <MotionConfig reducedMotion="user"><a className="skip-main" href="#main">Skip to content</a><Navbar/><PortfolioTools/><ResumePrint/><main id="main"><Hero/><Suspense fallback={<div role="status" aria-live="polite" style={{padding:'24px',textAlign:'center'}}>Loading portfolio sections…</div>}><About/><IntroVideo/><CodingProfile/><Suspense fallback={<div role="status">Loading skills…</div>}><DoorExperience/></Suspense><Suspense fallback={<div role="status">Loading projects…</div>}><Projects/></Suspense><EvidenceHub/><Experience/><Suspense fallback={<div role="status">Loading recognition…</div>}><Achievements/></Suspense><section className="paper-section recruiter-summary" id="quick-view"><div className="section-shell"><p className="section-kicker">RECRUITER / AT A GLANCE</p><h2 className="editorial-heading">The essentials.<br/><em>At a glance.</em></h2><p className="rq-lede">Cloud & DevOps · Application Development · Applied AI</p><p className="rq-projects"><span>SELECTED CASE STUDIES</span> <a href="#project-01">SPORTIQ</a> · <a href="#project-02">LOCALZ</a> · <a href="#project-03">MEDISYNC</a> · <a href="#project-04">RUBIX</a> · <a href="#project-05">TRAFFIC SYSTEM MANAGEMENT</a> · <a href="#project-06">CLOUDMART</a></p><div className="rq-actions"><a href="mailto:sanjukesu13@gmail.com">Email Sanjeev ↗</a><a href="https://github.com/Sanjeev7673">GitHub ↗</a><a href="https://www.linkedin.com/in/sanjeevkesavan/">LinkedIn ↗</a><button onClick={()=>window.dispatchEvent(new CustomEvent("portfolio-tool",{detail:"Resume"}))}>View profile ↗</button></div></div></section><Suspense fallback={<div role="status">Loading contact…</div>}><Contact/></Suspense></Suspense></main></MotionConfig>}