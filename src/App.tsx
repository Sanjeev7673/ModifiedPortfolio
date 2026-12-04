import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import { PortfolioTools, TerminalPanel } from './components/PortfolioTools';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
const About=lazy(()=>import('./components/Sections').then(m=>({default:m.About})));
const Projects=lazy(()=>import('./components/Sections').then(m=>({default:m.Projects})));
const Experience=lazy(()=>import('./components/Sections').then(m=>({default:m.Experience})));
const Achievements=lazy(()=>import('./components/Sections').then(m=>({default:m.Achievements})));
const DoorExperience=lazy(()=>import('./components/DoorExperience').then(m=>({default:m.DoorExperience})));
const Contact=lazy(()=>import('./components/Contact').then(m=>({default:m.Contact})));
export default function App(){return <MotionConfig reducedMotion="user"><a className="skip-main" href="#main">Skip to content</a><Navbar/><PortfolioTools/><main id="main"><Hero/><Suspense fallback={null}><About/><DoorExperience/><div className="paper-section"><div className="section-shell"><TerminalPanel/></div></div><Projects/><Experience/><Achievements/><section className="paper-section recruiter-summary" id="quick-view"><div className="section-shell"><h2>Recruiter quick view</h2><p>Full stack · Cloud · DevOps · AI</p><p>Selected work: <a href="#project-01">SPORTIQ</a> · <a href="#project-02">LOCALZ</a> · <a href="#project-03">MEDISYNC</a> · <a href="#project-04">RUBIX</a> · <a href="#project-05">TRAFFIC SYSTEM MANAGEMENT</a> · <a href="#project-06">CLOUDMART</a></p><a href="mailto:sanjukesu13@gmail.com">Email Sanjeev</a> · <a href="https://github.com/Sanjeev7673">GitHub</a> · <a href="https://www.linkedin.com/in/sanjeevkesavan/">LinkedIn</a></div></section><Contact/></Suspense></main></MotionConfig>}