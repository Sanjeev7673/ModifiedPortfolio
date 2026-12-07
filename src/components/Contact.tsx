import {VisitorCounter} from './VisitorCounter';
import { useState, useRef, type FormEvent } from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/portfolio';
import { moveMagneticTarget, resetMagneticTarget } from '../lib/magnetic';

const formVariants: Variants = {
  hidden: { opacity: 1, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, staggerChildren: 0.09, delayChildren: 0.08 } },
};

const fieldVariants: Variants = {
  hidden: { opacity: 1, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } },
};

const footerLinks = [
  ['home', 'Home'], ['about', 'About'], ['expertise', 'Expertise'],
  ['projects', 'Projects'], ['experience', 'Experience'], ['recognition', 'Recognition'], ['contact', 'Contact'],
];

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [copyError,setCopyError]=useState(false);

  async function copyEmail() {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  }

  const [sending,setSending]=useState(false);
  const inFlight=useRef(false);
  const [feedback,setFeedback]=useState<{ok:boolean;text:string}|null>(null);
  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(inFlight.current)return;
    const form=event.currentTarget;
    if(!form.reportValidity())return;
    const data=new FormData(form);
    if(String(data.get('_gotcha')??'').trim())return;
    if(!String(data.get('name')??'').trim()||!String(data.get('message')??'').trim()){setFeedback({ok:false,text:'Please enter your name and message.'});return;}
    const endpoint=import.meta.env.VITE_CONTACT_FORM_ENDPOINT;
    setFeedback(null);
    if(!endpoint){setFeedback({ok:false,text:'Direct messaging is not configured yet. Please use Email me.'});return;}
    inFlight.current=true;
    setSending(true);
    const controller=new AbortController();
    const timer=window.setTimeout(()=>controller.abort(),20000);
    try{
      const response=await fetch(endpoint,{method:'POST',signal:controller.signal,body:data,headers:{Accept:'application/json'}});
      if(!response.ok)throw new Error('Submission failed');
      form.reset();
      setFeedback({ok:true,text:'Message submitted successfully. Thank you for reaching out!'});
    }catch{setFeedback({ok:false,text:controller.signal.aborted?'Request timed out. Please try again or email me directly.':'Could not send your message. Please try again or use Email me.'});}
    finally{window.clearTimeout(timer);inFlight.current=false;setSending(false);}
  }

  return (
    <footer className="contact-section" id="contact">
      <div className="contact-inner">
        <div className="contact-main">
          <div className="contact-copy">
            <p className="contact-eyebrow"><span className="status-dot" /> COIMBATORE, INDIA <span>·</span> CONTACT</p>
            <motion.h2 initial={{ opacity: 1, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}>Need something built?<br /><em>Let&apos;s build what&apos;s next.</em></motion.h2>
            <motion.p className="contact-intro" initial={{ opacity: 1, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.12, duration: 0.55 }}>Have an idea, project or opportunity? Let&apos;s connect and create something meaningful.</motion.p>
            <a className="pill-button pill-paper" href={`mailto:${profile.email}`} onPointerMove={moveMagneticTarget} onPointerLeave={resetMagneticTarget}>Email me <span><ArrowRight size={16} /></span></a>
            <div className="contact-address-row">
              <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={15} /></a>
              <button className="copy-email" type="button" onClick={copyEmail} aria-live="polite">{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? 'Copied' : copyError ? 'Copy failed — select email manually' : 'Copy email'}</button>
            </div>
          </div>

          <motion.form className="contact-form" onSubmit={sendMessage} variants={formVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }}>
            <motion.p className="form-title" variants={fieldVariants}>TELL ME WHAT YOU&apos;RE THINKING <span>01 — 04</span></motion.p>
            <motion.div className="form-field" variants={fieldVariants}><label htmlFor="contact-name">Name</label><input id="contact-name" name="name" maxLength={100} autoComplete="name" required placeholder="Your name" /></motion.div>
            <motion.div className="form-field" variants={fieldVariants}><label htmlFor="contact-email">Email</label><input id="contact-email" name="email" maxLength={254} type="email" autoComplete="email" required placeholder="you@example.com" /></motion.div>
            <motion.div className="form-field" variants={fieldVariants}><label htmlFor="project-type">Project type</label><select id="project-type" name="projectType" defaultValue=""><option value="" disabled>Select a project type</option><option>Web development</option><option>App development</option><option>Cloud / DevOps</option><option>AI application</option><option>Other</option></select></motion.div>
            <motion.div className="form-field" variants={fieldVariants}><label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" maxLength={3000} required rows={3} placeholder="A few details about your idea..." /></motion.div>
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" hidden aria-hidden="true"/><motion.button className="form-submit" type="submit" disabled={sending} variants={fieldVariants}>{sending?"Sending…":"Send Message"} <ArrowUpRight size={15} /></motion.button>
            <motion.p className="form-note" role="status" aria-live="polite" variants={fieldVariants}>{feedback?.text ?? "Send your enquiry directly, or use the email link."}</motion.p>
          </motion.form>
        </div>

        <div className="footer-grid">
          <div className="footer-group footer-work"><p>ELSEWHERE</p><a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={14} /> GitHub <ArrowUpRight size={12} /></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={14} /> LinkedIn <ArrowUpRight size={12} /></a><a href={`mailto:${profile.email}`}><Mail size={14} /> Email <ArrowUpRight size={12} /></a></div>
          <div className="footer-group"><p>NAVIGATE</p><div className="footer-nav">{footerLinks.map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}</div></div>
          <div className="footer-status"><p>STUDYING</p><span>BE Computer Science &amp; Engineering</span><span>SNS College of Technology</span><span>Expected graduation · April 2028</span></div>
        </div>
        <div className="footer-bottom"><a className="footer-mark" href="#home">SK<span>.</span></a><span>© {new Date().getFullYear()} Sanjeev Kesavan</span><span>BUILT WITH CURIOSITY IN COIMBATORE</span><a href="#home">Back to top ↑</a></div>
        <VisitorCounter/>
      </div>
    </footer>
  );
}