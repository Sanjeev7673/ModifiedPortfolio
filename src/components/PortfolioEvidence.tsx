import { useMemo, useState } from 'react';
import { projects } from '../data/portfolio';
import './PortfolioEvidence.css';

const filters = ['All', 'AI', 'Web', 'Mobile', 'Cloud', 'Healthcare', 'Concepts'] as const;
type Filter = typeof filters[number];
const matches: Record<string, string[]> = {
  SPORTIQ: ['AI', 'Mobile', 'Cloud'],
  LOCALZ: ['Web'],
  MEDISYNC: ['Healthcare'],
  RUBIX: ['Web'],
  'TRAFFIC SYSTEM MANAGEMENT': ['AI'],
  CLOUDMART: ['Web', 'Cloud'],
};
const skillEvidence = [
  { skill: 'React / TypeScript', proof: 'LOCALZ and RUBIX are listed with these technologies; repository links are not yet published.' },
  { skill: 'Flutter', proof: 'Listed in the SPORTIQ project stack.' },
  { skill: 'TensorFlow Lite / MediaPipe', proof: 'Listed in the SPORTIQ project stack.' },
  { skill: 'Google Cloud / Firebase', proof: 'Listed in the SPORTIQ and other project / skill records.' },
  { skill: 'GitHub Actions', proof: 'Repository workflows run TypeScript checks, Playwright, dependency audits and Lighthouse.' },
  { skill: 'Vercel', proof: 'The portfolio is configured with Vercel response security headers and has a production deployment.' },
];
export function PortfolioEvidence() {
  const [filter, setFilter] = useState<Filter>('All');
  const [search, setSearch] = useState('');
  const items = useMemo(() => projects.filter(project => {
    const category = matches[project.title] || [];
    const filterMatch = filter === 'All' || (filter === 'Concepts' ? !project.href : category.includes(filter));
    const searchMatch = (project.title + ' ' + project.description + ' ' + project.technologies.join(' ')).toLowerCase().includes(search.toLowerCase());
    return filterMatch && searchMatch;
  }), [filter, search]);
  return <section className="evidence-section paper-section" id="project-evidence">
    <div className="section-shell">
      <p className="section-kicker">04 / CASE STUDIES &amp; PROOF</p>
      <h2 className="editorial-heading">Ideas, implementation<br/><em>and evidence.</em></h2>
      <p className="evidence-lede">A clearer view of what is documented, what is a concept, and where technical proof is available. No placeholder metrics or invented repository links.</p>
      <div className="evidence-controls">
        <label className="evidence-search-label" htmlFor="evidence-search">Find a project</label>
        <input id="evidence-search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search title or technology"/>
        <div className="evidence-filter" role="group" aria-label="Filter projects">
          {filters.map(value => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</button>)}
        </div>
      </div>
      <div className="evidence-grid" aria-live="polite">
        {items.map(project => <article className="evidence-card" key={project.number}>
          <div className="evidence-card-top"><span>{project.number} / {project.category}</span><span className={project.href ? 'evidence-status evidence-status-linked' : 'evidence-status'}>{project.href ? 'Repository linked' : 'Concept / link pending'}</span></div>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className="evidence-tags">{(project.technologies.length ? project.technologies : ['Stack not documented']).map(tag => <span key={tag}>{tag}</span>)}</div>
          <div className="evidence-card-foot">
            <span>{project.href ? 'Repository evidence available' : 'Implementation evidence not published'}</span>
            {project.href && <a href={project.href} target="_blank" rel="noopener noreferrer">Open repository ↗</a>}
          </div>
          <details><summary>Case-study checklist</summary><ol><li>Problem and intended users</li><li>Architecture and data flow</li><li>Personal contribution and implementation</li><li>Testing, limitations and measured outcome</li><li>Real screenshots and repository / demo links</li></ol><p className="evidence-note">Only the project description and listed stack are currently published for this entry. Add implementation notes and real evidence before presenting it as a completed case study.</p></details>
        </article>)}
        {!items.length && <p role="status" className="evidence-empty">No projects match this filter.</p>}
      </div>
      <div className="skills-proof">
        <p className="section-kicker">SKILLS → EVIDENCE</p>
        <h3>Show the work behind the skill.</h3>
        <div className="skills-proof-list">{skillEvidence.map(item => <div key={item.skill}><strong>{item.skill}</strong><p>{item.proof}</p></div>)}</div>
        <p className="evidence-note">This map reflects technologies and workflows present in the repository. It does not imply production-level expertise or ownership beyond the published evidence.</p>
      </div>
    </div>
  </section>;
}

export function CloudDelivery() {
  const stages = [
    ['01', 'Source', 'GitHub repository'],
    ['02', 'Install', 'npm ci'],
    ['03', 'Verify', 'TypeScript build + Playwright'],
    ['04', 'Secure', 'Dependency + source audits'],
    ['05', 'Measure', 'Lighthouse audit'],
    ['06', 'Deliver', 'Vercel production deployment'],
  ];
  return <section className="cloud-proof-section paper-section" id="cloud-delivery">
    <div className="section-shell">
      <p className="section-kicker">05 / CLOUD DELIVERY &amp; OPERATIONS</p>
      <h2 className="editorial-heading">From commit<br/><em>to confidence.</em></h2>
      <p className="evidence-lede">A repository-backed view of the delivery practices already configured for this portfolio.</p>
      <div className="architecture-showcase">
        <p className="cloud-proof-label">CLOUD ARCHITECTURE / CURRENT PORTFOLIO</p>
        <div className="architecture-flow" aria-label="Portfolio hosting and delivery architecture">
          <div><strong>Visitor browser</strong><small>HTTPS request</small></div><span aria-hidden="true">→</span>
          <div><strong>Vercel edge / hosting</strong><small>Serves the built frontend</small></div><span aria-hidden="true">→</span>
          <div><strong>React + Vite app</strong><small>Static portfolio experience</small></div>
        </div>
        <div className="architecture-source"><strong>GitHub repository</strong><span>Source and version history</span><i aria-hidden="true">↓</i><strong>GitHub Actions</strong><span>Type checks · browser tests · audits · Lighthouse</span><i aria-hidden="true">↓</i><strong>Vercel deployment</strong><span>Production hosting</span></div>
        <p className="evidence-note">This diagram reflects the current repository and hosting workflow. No database, container platform, Kubernetes cluster or infrastructure-as-code deployment is claimed for this portfolio.</p>
      </div>
      <div className="delivery-flow" aria-label="Portfolio delivery pipeline">
        {stages.map(([number, title, detail], index) => <div className="delivery-stage" key={number}>
          <span>{number}</span><strong>{title}</strong><small>{detail}</small>{index < stages.length - 1 && <i aria-hidden="true">→</i>}
        </div>)}
      </div>
      <div className="cloud-proof-grid">
        <article><span className="cloud-proof-label">CI / QUALITY</span><h3>Automated checks</h3><p>GitHub Actions workflows include dependency installation, TypeScript compilation, Playwright browser tests, lifecycle checks and Lighthouse.</p><a href="https://github.com/Sanjeev7673/ModifiedPortfolio/blob/main/.github/workflows/portfolio-audit.yml" target="_blank" rel="noopener noreferrer">Inspect portfolio audit workflow ↗</a></article>
        <article><span className="cloud-proof-label">SECURITY</span><h3>Baseline controls</h3><p>The security workflow runs dependency auditing, source checks for secrets and external links, TypeScript checks, and mocked contact / network-host tests.</p><a href="https://github.com/Sanjeev7673/ModifiedPortfolio/blob/main/.github/workflows/security-audit.yml" target="_blank" rel="noopener noreferrer">Inspect security workflow ↗</a></article>
        <article><span className="cloud-proof-label">INFRASTRUCTURE</span><h3>Vercel delivery</h3><p>The deployment configuration sets response headers including nosniff, strict-origin referrer policy, frame denial and a restrictive permissions policy.</p><a href="https://vercel.com/" target="_blank" rel="noopener noreferrer">Vercel platform ↗</a></article>
        <article><span className="cloud-proof-label">OBSERVABILITY</span><h3>What is measured</h3><p>Browser automation and Lighthouse provide repeatable functional and performance checks. A production monitoring dashboard and alerting evidence are not currently published here.</p><span className="evidence-status">Monitoring proof pending</span></article>
      </div>
      <p className="evidence-note">This is a documentation of configured repository checks, not a claim that every check is currently green. Latest recorded CI runs include known end-to-end test failures; review the Actions history before relying on a pass status.</p>
    </div>
  </section>;
}
