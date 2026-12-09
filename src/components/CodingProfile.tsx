import { useCallback, useEffect, useMemo, useState } from 'react';
import { RefreshCw, ExternalLink } from 'lucide-react';
import './CodingProfile.css';

type LiveProfile = {
  fetchedAt?: string; rank?: number; solved?: Record<string, number>;
  totals?: Record<string, number>; calendar?: Record<string, number>;
  activeDays?: number; currentStreak?: number;
  badges?: { name: string; icon: string }[];
};
const levels = [
  { key: 'easy', label: 'Easy', color: '#16877d' },
  { key: 'medium', label: 'Medium', color: '#a77b25' },
  { key: 'hard', label: 'Hard', color: '#bd5353' },
];
function Metric({ label, value }: { label: string; value: number | undefined }) {
  return value === undefined || !Number.isFinite(value) ? null : <div className="lc-metric"><span>{label}</span><strong>{value.toLocaleString('en-US')}</strong></div>;
}
function Skeleton() {
  return <div className="lc-grid" aria-label="Loading live LeetCode data"><div className="lc-card lc-skeleton"><i/><i/><i/></div><div className="lc-card lc-skeleton"><i/><i/><i/></div><div className="lc-card lc-skeleton lc-wide"><i/><i/></div></div>;
}
export function CodingProfile() {
  const [data, setData] = useState<LiveProfile | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [refreshing, setRefreshing] = useState(false);
  const refresh = useCallback(async () => {
    setRefreshing(true); setStatus('loading'); setData(null);
    try {
      const response = await fetch('/api/leetcode', { cache: 'no-store' });
      if (!response.ok) throw new Error('Unavailable');
      const value = await response.json() as LiveProfile;
      const hasFields = [value.rank !== undefined, !!value.solved && Object.keys(value.solved).length > 0, !!value.totals && Object.keys(value.totals).length > 0, !!value.calendar, value.activeDays !== undefined, value.currentStreak !== undefined, !!value.badges].some(Boolean);
      if (!hasFields) throw new Error('Empty profile');
      setData(value); setStatus('ready');
    } catch { setData(null); setStatus('error'); }
    finally { setRefreshing(false); }
  }, []);
  useEffect(() => {
    void refresh();
    const timer = window.setInterval(() => { if (document.visibilityState === 'visible') void refresh(); }, 60000);
    const onVisible = () => { if (document.visibilityState === 'visible') void refresh(); };
    document.addEventListener('visibilitychange', onVisible); window.addEventListener('focus', onVisible);
    return () => { window.clearInterval(timer); document.removeEventListener('visibilitychange', onVisible); window.removeEventListener('focus', onVisible); };
  }, [refresh]);
  const breakdown = useMemo(() => levels.map(level => ({ ...level, solved: data?.solved?.[level.key], total: data?.totals?.[level.key] })).filter(x => x.solved !== undefined || x.total !== undefined), [data]);
  const solvedTotal = data?.solved ? Object.values(data.solved).reduce((sum, n) => sum + n, 0) : undefined;
  const days = useMemo(() => {
    if (!data?.calendar) return [];
    const today = new Date(); today.setUTCHours(0, 0, 0, 0);
    return Array.from({ length: 364 }, (_, i) => { const date = new Date(today); date.setUTCDate(date.getUTCDate() - 363 + i); return { date: date.toISOString().slice(0, 10), count: data.calendar?.[String(date.getTime() / 1000)] ?? 0 }; });
  }, [data]);
  return <section id="coding-profile" className="paper-section lc-section" aria-labelledby="coding-title"><div className="section-shell">
    <p className="section-kicker">CODING PROFILE / LEETCODE</p>
    <div className="lc-heading"><h2 id="coding-title" className="editorial-heading">LeetCode.</h2><button className="lc-refresh" onClick={() => void refresh()} disabled={refreshing} aria-label="Refresh live LeetCode data"><RefreshCw size={15} className={refreshing ? 'lc-spin' : ''}/> Refresh</button></div>
    <p className="lc-profile-link"><a href="https://leetcode.com/u/Sanjeev_K13/" target="_blank" rel="noopener noreferrer">Sanjeev_K13 <ExternalLink size={13}/></a><span>Public profile · Live data</span></p>
    {status === 'loading' ? <Skeleton/> : status === 'error' ? <p className="lc-unavailable" role="status" aria-live="polite">Live data temporarily unavailable.</p> : data && <><div className="lc-grid">
      {(data.rank !== undefined || solvedTotal !== undefined || data.activeDays !== undefined || data.currentStreak !== undefined) && <div className="lc-card"><p className="lc-label">PROFILE OVERVIEW</p><div className="lc-metrics"><Metric label="Global rank" value={data.rank}/><Metric label="Problems solved" value={solvedTotal}/><Metric label="Active days" value={data.activeDays}/><Metric label="Current streak" value={data.currentStreak}/></div></div>}
      {breakdown.length > 0 && <div className="lc-card"><p className="lc-label">SOLVED BY DIFFICULTY</p><div className="lc-breakdown">{breakdown.map(item => <div key={item.key}><div><span style={{color:item.color}}>{item.label}</span><strong>{item.solved === undefined ? '—' : item.solved.toLocaleString('en-US')}{item.total === undefined ? '' : ' / ' + item.total.toLocaleString('en-US')}</strong></div>{item.solved !== undefined && item.total !== undefined && item.total > 0 && <div className="lc-track"><i style={{width:Math.min(100,item.solved/item.total*100)+'%',background:item.color}}/></div>}</div>)}</div></div>}
      {data.badges && <div className="lc-card"><p className="lc-label">BADGES · {data.badges.length}</p>{data.badges.length ? <div className="lc-badges">{data.badges.map((b,i)=><figure key={b.name+i}><img src={b.icon} alt={b.name} loading="lazy" referrerPolicy="no-referrer"/><figcaption>{b.name}</figcaption></figure>)}</div> : <p className="lc-muted">No badges returned by the live profile.</p>}</div>}
      {data.calendar && <div className="lc-card lc-wide"><div className="lc-activity-head"><div><p className="lc-label">SUBMISSION ACTIVITY</p><h3>Last 52 weeks</h3></div><Metric label="Active days" value={data.activeDays}/></div><div className="lc-heatmap" role="img" aria-label="LeetCode daily submission activity for the last 52 weeks">{days.map(d=><span key={d.date} title={d.date+': '+d.count+' submissions'} data-level={d.count===0?0:d.count===1?1:d.count<=3?2:d.count<=5?3:4}/>)}</div><p className="lc-muted">Each square represents one calendar day of public submission activity.</p></div>}
    </div>{data.fetchedAt && <p className="lc-sync">Live data · Last synced {new Date(data.fetchedAt).toLocaleString()}</p>}</>}
  </div></section>;
}
