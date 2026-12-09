import { experience, certifications, achievements } from '../data/portfolio';
import './CareerEvidence.css';
export function CareerEvidence(){return <section className="career-evidence-section paper-section" id="career-evidence"><div className="section-shell">
<p className="section-kicker">06 / EXPERIENCE &amp; RECOGNITION</p><h2 className="editorial-heading">Progress, practice<br/><em>and recognition.</em></h2>
<p className="evidence-lede">Role titles, dates, credentials and achievements shown here are drawn from the published portfolio record. Detailed responsibility statements and quantified outcomes are not added unless supported by evidence.</p>
<div className="career-evidence-grid"><div><h3>Experience &amp; education</h3>{experience.map((item,index)=><article className="career-evidence-item" key={item.period+item.role}><span>{item.year} / {String(index+1).padStart(2,'0')}</span><strong>{item.role}</strong><p>{item.company}</p><small>{item.period}</small></article>)}</div>
<div><h3>Credentials</h3>{certifications.map(item=><article className="career-evidence-item" key={item}><strong>{item}</strong><small>Credential listed in portfolio</small></article>)}<h3 className="career-subhead">Recognition</h3>{achievements.map(item=><article className="career-evidence-item" key={item}><p>{item}</p></article>)}</div></div>
<p className="evidence-note">Attach the relevant certificate, offer letter, work sample or project link before adding detailed claims about responsibilities or outcomes.</p>
</div></section>}