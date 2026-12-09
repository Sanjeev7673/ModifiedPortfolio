import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import './RecognitionMuseum.css';
type Print={title:string;kind:string;issuer?:string;status:string;index:number;url?:string;image?:string;date?:string;certificate?:string;thumbnail?:string;credentialId?:string;expiry?:string;linkChecked?:boolean;detailsMatched?:boolean};
const records:Print[]=[{"title":"Effective Leadership","issuer":"HP LIFE","kind":"Certification","index":1,"status":"Original document supplied","image":"/credentials/record-1-original.webp","thumbnail":"/credentials/record-1-thumb.webp","date":"2025-08-19","credentialId":"48276485-5ca4-4f61-a952-bd849cd7bc1c"},{"title":"Databricks AI Agent Fundamentals","issuer":"Databricks","kind":"Certification","index":2,"status":"Official link supplied","image":"/credentials/record-2-original.webp","thumbnail":"/credentials/record-2-thumb.webp","url":"https://credentials.databricks.com/883b9176-ed61-4199-9ec0-2facbb6eb823#acc.Bq5T8Oi9","date":"2025-10-07"},{"title":"Adivya 2.0 – Developer Hackathon","issuer":"Enginow","kind":"Participation","index":3,"status":"Original document supplied","image":"/credentials/record-3-original.webp","thumbnail":"/credentials/record-3-thumb.webp"},{"title":"Agentic AI Hackathon","issuer":"GL Bajaj Institute of Technology and Management","kind":"Participation","index":4,"status":"Original document supplied","image":"/credentials/record-4-original.webp","thumbnail":"/credentials/record-4-thumb.webp"},{"title":"Introduction to Cloud","issuer":"Analytics Vidhya","kind":"Certification","index":5,"status":"Original document supplied","image":"/credentials/record-5-original.webp","thumbnail":"/credentials/record-5-thumb.webp","date":"2025-09-26","credentialId":"hkhmnjvpcq"},{"title":"Anti-Drug Pledge","issuer":"Department of Social Justice & Empowerment, Government of India","kind":"Pledge","index":6,"status":"Original document supplied","image":"/credentials/record-6-original.webp","thumbnail":"/credentials/record-6-thumb.webp","date":"2025-11-18","credentialId":"BHNM3301863768"},{"title":"Microsoft Certified: Azure AI Fundamentals","issuer":"Microsoft","kind":"Certification","index":7,"status":"Official link supplied","image":"/credentials/record-7-original.webp","thumbnail":"/credentials/record-7-thumb.webp","url":"https://www.credly.com/badges/f1e56a47-30ee-4582-a15f-019418adf7cf/public_url","date":"2025-09-18","credentialId":"wN9AS-2FMo"},{"title":"Cloud Computing Training","issuer":"ORVIONAR","kind":"Training","index":8,"status":"Original document supplied","image":"/credentials/record-8-original.webp","thumbnail":"/credentials/record-8-thumb.webp"},{"title":"SkillQuest – Generative AI Literacy","issuer":"","kind":"Certification","index":9,"status":"Original document supplied","image":"/credentials/record-9-original.webp","thumbnail":"/credentials/record-9-thumb.webp","date":"2026-05-11","credentialId":"67948333"},{"title":"Introduction to Cybersecurity Awareness","issuer":"HP LIFE","kind":"Certification","index":10,"status":"Original document supplied","image":"/credentials/record-10-original.webp","thumbnail":"/credentials/record-10-thumb.webp","date":"2025-06-13","credentialId":"2c1c73b7-d7b3-4c9d-b0f7-240a7c6d39f3"},{"title":"Live Chatbot Creation Using Generative AI","issuer":"KPR Institute of Engineering and Technology","kind":"Workshop","index":12,"status":"Original document supplied","image":"/credentials/record-12-original.webp","thumbnail":"/credentials/record-12-thumb.webp","date":"2026-02-06","credentialId":"KPRIET/CS/CBWS/069"},{"title":"CIT certificate","issuer":"","kind":"Document","index":13,"status":"Original document supplied","image":"/credentials/record-13-original.webp","thumbnail":"/credentials/record-13-thumb.webp"},{"title":"Recognition document","issuer":"","kind":"Document","index":14,"status":"Original document supplied","image":"/credentials/record-14-original.webp","thumbnail":"/credentials/record-14-thumb.webp"},{"title":"Cloud Computing Internship","issuer":"Edu Tantr","kind":"Internship","index":15,"status":"Original document supplied","image":"/credentials/record-15-original.webp","thumbnail":"/credentials/record-15-thumb.webp"},{"title":"Google course certificate","issuer":"Google","kind":"Certification","index":17,"status":"Original document supplied","image":"/credentials/record-17-original.webp","thumbnail":"/credentials/record-17-thumb.webp","date":"2025-09-30"},{"title":"Hack For Green Bharat","issuer":"Tech Masters India","kind":"Participation","index":18,"status":"Original document supplied","image":"/credentials/record-18-original.webp","thumbnail":"/credentials/record-18-thumb.webp"},{"title":"HackACE 2026 – document 1","issuer":"","kind":"Participation","index":19,"status":"Original document supplied","image":"/credentials/record-19-original.webp","thumbnail":"/credentials/record-19-thumb.webp","credentialId":"3KH86O9KIP5KR"},{"title":"HackACE 2026 – document 2","issuer":"","kind":"Participation","index":21,"status":"Original document supplied","image":"/credentials/record-21-original.webp","thumbnail":"/credentials/record-21-thumb.webp","credentialId":"3KH86O9KIP5KR"},{"title":"HackNIMA 2026 – document 1","issuer":"","kind":"Participation","index":22,"status":"Original document supplied","image":"/credentials/record-22-original.webp","thumbnail":"/credentials/record-22-thumb.webp","credentialId":"P58C7BLZXJJ1E"},{"title":"HackNIMA 2026 – document 2","issuer":"","kind":"Participation","index":23,"status":"Original document supplied","image":"/credentials/record-23-original.webp","thumbnail":"/credentials/record-23-thumb.webp","credentialId":"P58C7BLZXJJ1E"},{"title":"Enterprise Design Thinking – Team Essentials for AI","issuer":"IBM","kind":"Digital badge","index":24,"status":"Official link supplied","image":"/credentials/record-24-original.webp","thumbnail":"/credentials/record-24-thumb.webp","url":"https://www.credly.com/badges/2c632757-1edf-4d35-b43a-0c8b2aca42e9/public_url","date":"2024-12-22"},{"title":"Enterprise Design Thinking Practitioner","issuer":"IBM","kind":"Digital badge","index":25,"status":"Official link supplied","image":"/credentials/record-25-original.webp","thumbnail":"/credentials/record-25-thumb.webp","url":"https://www.credly.com/badges/fedc1fc2-9d04-4759-83b1-26e3bd139a53/public_url","date":"2024-10-19"},{"title":"Enterprise Design Thinking Co-Creator","issuer":"IBM","kind":"Digital badge","index":26,"status":"Official link supplied","image":"/credentials/record-26-original.webp","thumbnail":"/credentials/record-26-thumb.webp","url":"https://www.credly.com/badges/bcaa7777-3d67-412f-8c91-abc413423d09/public_url","date":"2024-11-20"},{"title":"MazeXplorer – TantraFiesta’25","issuer":"IIIT Nagpur","kind":"Participation","index":27,"status":"Original document supplied","image":"/credentials/record-27-original.webp","thumbnail":"/credentials/record-27-thumb.webp"},{"title":"DevOps Training","issuer":"ORVIONAR","kind":"Training","index":28,"status":"Original document supplied","image":"/credentials/record-28-original.webp","thumbnail":"/credentials/record-28-thumb.webp"},{"title":"International Hackathon 360° 3.O – document 1","issuer":"","kind":"Participation","index":29,"status":"Original document supplied","image":"/credentials/record-29-original.webp","thumbnail":"/credentials/record-29-thumb.webp","credentialId":"J8F3CZILNRJ7E","url":"https://www.eclearnix.com/credential-validation"},{"title":"International Hackathon 360° 3.O – document 2","issuer":"","kind":"Participation","index":30,"status":"Original document supplied","image":"/credentials/record-30-original.webp","thumbnail":"/credentials/record-30-thumb.webp","credentialId":"J8F3CZILNRJ7E","url":"https://www.eclearnix.com/credential-validation"},{"title":"International Hackathon 360° 4.O – document 1","issuer":"","kind":"Participation","index":31,"status":"Original document supplied","image":"/credentials/record-31-original.webp","thumbnail":"/credentials/record-31-thumb.webp","credentialId":"THG9OTKJ84V1T","url":"https://www.eclearnix.com/credential-validation"},{"title":"International Hackathon 360° 4.O – document 2","issuer":"","kind":"Participation","index":32,"status":"Original document supplied","image":"/credentials/record-32-original.webp","thumbnail":"/credentials/record-32-thumb.webp","credentialId":"THG9OTKJ84V1T","url":"https://www.eclearnix.com/credential-validation"},{"title":"NIT certificate","issuer":"","kind":"Document","index":35,"status":"Original document supplied","image":"/credentials/record-35-original.webp","thumbnail":"/credentials/record-35-thumb.webp"},{"title":"Google Drive","issuer":"Skillup","kind":"Certification","index":38,"status":"Original document supplied","image":"/credentials/record-38-original.webp","thumbnail":"/credentials/record-38-thumb.webp","date":"2025-10-12","credentialId":"9151114"},{"title":"Oracle Cloud Infrastructure 2025 Certified Generative AI Professional","issuer":"Oracle","kind":"Certification","index":39,"status":"Original document supplied","image":"/credentials/record-39-original.webp","thumbnail":"/credentials/record-39-thumb.webp","date":"2025-10-30","credentialId":"103029253OCI25GAIOCP","expiry":"2027-10-30"},{"title":"Recognition document – Sanjeev K","issuer":"","kind":"Document","index":40,"status":"Original document supplied","image":"/credentials/record-40-original.webp","thumbnail":"/credentials/record-40-thumb.webp"},{"title":"Web Development Internship","issuer":"Shlok Labs","kind":"Internship","index":41,"status":"Original document supplied","image":"/credentials/record-41-original.webp","thumbnail":"/credentials/record-41-thumb.webp"},{"title":"SIMATS certificate","issuer":"","kind":"Document","index":42,"status":"Original document supplied","image":"/credentials/record-42-original.webp","thumbnail":"/credentials/record-42-thumb.webp"},{"title":"AI Agents for Beginners","issuer":"Simplilearn","kind":"Certification","index":43,"status":"Original document supplied","image":"/credentials/record-43-original.webp","thumbnail":"/credentials/record-43-thumb.webp","date":"2025-09-16","credentialId":"8991350"},{"title":"Techno Kreaticon 3.0 Hackathon","issuer":"","kind":"Participation","index":45,"status":"Original document supplied","image":"/credentials/record-45-original.webp","thumbnail":"/credentials/record-45-thumb.webp"},{"title":"Techno Kreaticon 3.0","issuer":"","kind":"Participation","index":46,"status":"Original document supplied","image":"/credentials/record-46-original.webp","thumbnail":"/credentials/record-46-thumb.webp"},{"title":"ThinkRoot × Vortex ’26 Hackathon","issuer":"NIT Tiruchirappalli","kind":"Participation","index":47,"status":"Original document supplied","image":"/credentials/record-47-original.webp","thumbnail":"/credentials/record-47-thumb.webp"},{"title":"Recognition document – August 2026","issuer":"","kind":"Document","index":48,"status":"Original document supplied","image":"/credentials/record-48-original.webp","thumbnail":"/credentials/record-48-thumb.webp"},{"title":"IT for Business Success","issuer":"HP LIFE","kind":"Certification","index":51,"status":"Original document supplied","image":"/credentials/record-51-original.webp","thumbnail":"/credentials/record-51-thumb.webp","date":"2025-12-18","credentialId":"889fbd75-d527-48b3-811a-32a3c47934d8"},{"title":"Pledge certificate","issuer":"","kind":"Pledge","index":52,"status":"Original document supplied","image":"/credentials/record-52-original.webp","thumbnail":"/credentials/record-52-thumb.webp"},{"title":"SRM certificate","issuer":"","kind":"Document","index":53,"status":"Original document supplied","image":"/credentials/record-53-original.webp","thumbnail":"/credentials/record-53-thumb.webp"},{"title":"Cloud Computing Fundamentals","issuer":"IBM SkillsBuild","kind":"Digital badge","index":54,"status":"Official link supplied","image":"/credentials/record-54-original.webp","thumbnail":"/credentials/record-54-thumb.webp","url":"https://www.credly.com/badges/863ac3f9-12d5-4dac-accf-bda395c5f8dc/public_url","date":"2026-01-21"},{"title":"macOS certificate","issuer":"","kind":"Document","index":55,"status":"Original document supplied","image":"/credentials/record-55-original.webp","thumbnail":"/credentials/record-55-thumb.webp"},{"title":"AI/ML Internship","issuer":"","kind":"Internship","index":56,"status":"Original document supplied","image":"/credentials/record-56-original.webp","thumbnail":"/credentials/record-56-thumb.webp"},{"title":"From Relational Model (SQL) to MongoDB's Document Model","issuer":"MongoDB","kind":"Digital badge","index":57,"status":"Official link supplied","image":"/credentials/record-57-original.webp","thumbnail":"/credentials/record-57-thumb.webp","url":"https://www.credly.com/badges/37c8bfbe-666f-4f29-867d-9059688b9b8b/public_url","date":"2026-05-11"},{"title":"Programming in C","issuer":"Infosys","kind":"Certification","index":58,"status":"Original document supplied","image":"/credentials/record-58-original.webp","thumbnail":"/credentials/record-58-thumb.webp","date":"2024-12-22","url":"https://verify.onwingspan.com"},{"title":"General Aptitude Round – CODEWAVE","issuer":"Enginow","kind":"Participation","index":59,"status":"Original document supplied","image":"/credentials/record-59-original.webp","thumbnail":"/credentials/record-59-thumb.webp"}];
const featuredOrder=[7,2,57,24,25,26,54,15,41,56,8,28];
const featuredCredentials=new Set(featuredOrder);
const rank=(index:number)=>featuredCredentials.has(index)?featuredOrder.indexOf(index):featuredOrder.length;
const collection=records.sort((a,b)=>rank(a.index)-rank(b.index)||a.kind.localeCompare(b.kind)||a.index-b.index);
const formatDate=(date:string)=>new Date(date+'T00:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});


const yearOf = (item: Print) => item.date?.slice(0, 4) || 'Undated';
const categoryOf = (item: Print) => {
  if (item.kind === 'Certification' || item.kind === 'Digital badge') return 'Certifications';
  if (item.kind === 'Internship') return 'Internships';
  if (item.kind === 'Participation') return 'Hackathons & events';
  if (item.kind === 'Training' || item.kind === 'Workshop') return 'Training';
  return 'Other';
};

export function Achievements() {
  const reduced = useReducedMotion();
  const [category, setCategory] = useState('All');
  const [year, setYear] = useState('All');
  const [selected, setSelected] = useState<Print | null>(null);
  const [failed, setFailed] = useState<string[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const spotlightOrder = [39, 7, 2, 57, 24, 25, 26, 54, 15, 41, 56];
  const spotlight = spotlightOrder.map(index => collection.find(item => item.index === index)).filter((item): item is Print => Boolean(item));
  const years = useMemo(() => Array.from(new Set(collection.map(yearOf))).sort((a, b) => {
    if (a === 'Undated') return 1;
    if (b === 'Undated') return -1;
    return Number(b) - Number(a);
  }), []);
  const filtered = useMemo(() => collection.filter(item =>
    (category === 'All' || categoryOf(item) === category) &&
    (year === 'All' || yearOf(item) === year)
  ), [category, year]);
  const categories = ['All', 'Certifications', 'Internships', 'Hackathons & events', 'Training', 'Other'];
  const timelineCounts = years.map(value => ({ value, count: collection.filter(item => yearOf(item) === value).length }));

  useEffect(() => {
    const node = dialog.current;
    if (selected && node && !node.open) {
      node.showModal();
      document.body.style.overflow = 'hidden';
      closeButton.current?.focus();
    } else if (!selected && node?.open) {
      node.close();
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [selected]);

  function openRecord(item: Print) { setSelected(item); }
  function closeRecord() { setSelected(null); }

  return (
    <section id="recognition" className="paper-section editorial-credentials">
      <div className="section-shell">
        <div className="section-kicker"><span>05</span> / RECOGNITION &amp; CERTIFICATIONS</div>
        <div className="credentials-heading">
          <div>
            <p className="credentials-overline">A record of curiosity, effort &amp; practice</p>
            <h2 className="editorial-heading">Proof of<br /><em>progress.</em></h2>
          </div>
          <p className="credentials-intro">A considered archive of certifications, internships and experiences. Select any document to view the original artwork and its available verification details.</p>
        </div>

        {spotlight.length > 0 && (
          <section className="credential-spotlight" aria-labelledby="credential-spotlight-title">
            <div className="credential-spotlight-heading">
              <div>
                <p className="credentials-overline">Selected highlights</p>
                <h3 id="credential-spotlight-title">Work worth<br /><em>remembering.</em></h3>
              </div>
              <p>Professional certifications, technical learning and hands-on internship experience — brought together before the complete archive.</p>
            </div>
            <div className="credential-spotlight-grid">
              {spotlight.map((item, index) => (
                <motion.article key={item.index} className={index === 0 ? 'credential-spotlight-card is-lead' : 'credential-spotlight-card'} initial={reduced ? false : { opacity: 0, y: 34, scale: .965, rotateX: 3 }} whileInView={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }} whileHover={reduced ? undefined : { y: -9, scale: 1.018, rotateX: 2, rotateY: index % 2 === 0 ? 1.4 : -1.4 }} whileTap={reduced ? undefined : { scale: .985 }} viewport={{ once: true, amount: .12 }} style={{ transformPerspective: 1000 }} transition={{ type: 'spring', stiffness: 155, damping: 18, delay: reduced ? 0 : Math.min(index * .045, .36) }}>
                  <button type="button" className="credential-spotlight-button" onClick={() => openRecord(item)} aria-label={'Open ' + item.title}>
                    <span className="credential-spotlight-art">
                      {item.thumbnail && !failed.includes(item.thumbnail)
                        ? <img src={item.thumbnail} alt="" loading="lazy" onError={() => setFailed(items => [...items, item.thumbnail!])} />
                        : <span className="credential-art-fallback">{item.issuer || item.kind}</span>}
                      <span className="credential-spotlight-number">{String(index + 1).padStart(2, '0')}</span>
                      <span className="credential-spotlight-view">View document ↗</span>
                    </span>
                    <span className="credential-spotlight-copy">
                      <span className="credential-type">{item.kind}{item.date ? ' · ' + yearOf(item) : ''}</span>
                      <strong>{item.title}</strong>
                      <span>{item.issuer || 'Issuer not listed'}</span>
                    </span>
                  </button>
                </motion.article>
              ))}
            </div>
          </section>
        )}

        <div className="credential-archive-head">
          <div>
            <p className="credentials-overline">The archive</p>
            <h3>Browse the collection<span>.</span></h3>
          </div>
          <span className="credential-result-count">{filtered.length} / {collection.length} RECORDS</span>
        </div>

        <div className="credential-filters" aria-label="Filter credentials by category">
          {categories.map(item => (
            <button key={item} type="button" className={category === item ? 'is-active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>

        <div className="credential-timeline" aria-label="Filter credentials by year">
          <span className="credential-timeline-label">TIMELINE</span>
          <button type="button" className={year === 'All' ? 'is-active' : ''} aria-pressed={year === 'All'} onClick={() => setYear('All')}>All years</button>
          {timelineCounts.map(item => (
            <button type="button" key={item.value} className={year === item.value ? 'is-active' : ''} aria-pressed={year === item.value} onClick={() => setYear(item.value)}>
              <span>{item.value}</span><small>{String(item.count).padStart(2, '0')}</small>
            </button>
          ))}
        </div>

        <motion.div layout className="credential-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, index) => (
              <motion.article layout key={item.index} className="credential-card" initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0, scale: .97 }} transition={{ duration: reduced ? 0 : .24, delay: reduced ? 0 : Math.min(index * .018, .18) }}>
                <button className="credential-card-button" onClick={() => openRecord(item)} aria-label={'View ' + item.title}>
                  <span className="credential-card-art">
                    {item.thumbnail && !failed.includes(item.thumbnail)
                      ? <img src={item.thumbnail} alt="" loading="lazy" onError={() => setFailed(items => [...items, item.thumbnail!])} />
                      : <span className="credential-art-fallback">{item.issuer || item.kind}</span>}
                    <span className="credential-card-number">{String(item.index).padStart(2, '0')}</span>
                  </span>
                  <span className="credential-card-copy">
                    <span className="credential-card-meta">{categoryOf(item)} <i>·</i> {yearOf(item)}</span>
                    <strong>{item.title}</strong>
                    <span className="credential-issuer">{item.issuer || 'Issuer not listed'}</span>
                    <span className="credential-card-link">Inspect document <b>↗</b></span>
                  </span>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
          {filtered.length === 0 && <p className="credential-empty">No records match this selection. Try another category or year.</p>}
        </motion.div>

        <p className="credential-footnote">Original certificate artwork is used where supplied. Verification links and credential identifiers are shown only where they are present in the portfolio records.</p>
      </div>

      <dialog ref={dialog} className="credential-viewer" aria-label={selected?.title || 'Certificate viewer'} onCancel={event => { event.preventDefault(); closeRecord(); }} onClose={() => { if (selected) setSelected(null); }}>
        {selected && (
          <div className="credential-viewer-inner">
            <header className="credential-viewer-bar">
              <span>DOCUMENT / {String(collection.indexOf(selected) + 1).padStart(2, '0')} OF {collection.length}</span>
              <button ref={closeButton} type="button" onClick={closeRecord} aria-label="Close certificate viewer">Close <b>×</b></button>
            </header>
            <div className="credential-viewer-art">
              {selected.image && !failed.includes(selected.image)
                ? <img src={selected.image} alt={selected.title + ' original certificate'} onError={() => setFailed(items => [...items, selected.image!])} />
                : <div className="credential-art-fallback">{selected.issuer || selected.kind}</div>}
            </div>
            <div className="credential-viewer-details">
              <span className="credential-type">{selected.kind} {selected.issuer ? '· ' + selected.issuer : ''}</span>
              <h3>{selected.title}</h3>
              <div className="credential-viewer-facts">
                <p><small>ISSUED</small>{selected.date ? formatDate(selected.date) : 'Date not recorded'}</p>
                <p><small>CREDENTIAL ID</small>{selected.credentialId || 'Not recorded'}</p>
                {selected.expiry && <p><small>VALID UNTIL</small>{formatDate(selected.expiry)}</p>}
                <p><small>DOCUMENT STATUS</small>{selected.status}</p>
              </div>
              <p className="credential-verification">{selected.url ? 'An external credential or validation link is available. The link has not been independently re-verified here.' : 'Original document supplied; no external verification link is listed.'}</p>
              {selected.url && <a className="credential-verify-link" href={selected.url} target="_blank" rel="noopener noreferrer">Open verification link ↗</a>}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
