// Public LeetCode profile data only. No session cookies or credentials are used.
type Res = { status: (code: number) => { json: (value: unknown) => void }; setHeader: (name: string, value: string) => void };
export default async function handler(_req: unknown, res: Res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const query = 'query Portfolio($username: String!) { allQuestionsCount { difficulty count } matchedUser(username: $username) { profile { ranking } submitStatsGlobal { acSubmissionNum { difficulty count } } userCalendar { streak totalActiveDays submissionCalendar } badges { displayName icon } } }';
    const upstream = await fetch('https://leetcode.com/graphql', { method: 'POST', headers: { 'Content-Type': 'application/json', Referer: 'https://leetcode.com/' }, body: JSON.stringify({ query, variables: { username: 'Sanjeev_K13' } }), signal: AbortSignal.timeout(9000) });
    if (!upstream.ok) throw new Error('Upstream unavailable');
    const payload = await upstream.json();
    const user = payload?.data?.matchedUser;
    if (!user) throw new Error('Profile unavailable');
    const out: Record<string, unknown> = { username: 'Sanjeev_K13', fetchedAt: new Date().toISOString() };
    const rank = user.profile?.ranking;
    if (Number.isFinite(rank) && rank > 0) out.rank = rank;
    const solved: Record<string, number> = {};
    for (const item of user.submitStatsGlobal?.acSubmissionNum ?? []) if (typeof item?.difficulty === 'string' && Number.isFinite(item.count)) solved[item.difficulty.toLowerCase()] = item.count;
    if (Object.keys(solved).length) out.solved = solved;
    const totals: Record<string, number> = {};
    for (const item of payload.data.allQuestionsCount ?? []) if (typeof item?.difficulty === 'string' && Number.isFinite(item.count)) totals[item.difficulty.toLowerCase()] = item.count;
    if (Object.keys(totals).length) out.totals = totals;
    const calendar = user.userCalendar;
    if (Number.isFinite(calendar?.streak)) out.currentStreak = calendar.streak;
    if (Number.isFinite(calendar?.totalActiveDays)) out.activeDays = calendar.totalActiveDays;
    if (typeof calendar?.submissionCalendar === 'string') {
      try { const parsed = JSON.parse(calendar.submissionCalendar); if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) out.calendar = parsed; } catch { /* Other fields remain usable. */ }
    }
    if (Array.isArray(user.badges)) out.badges = user.badges.map((b: { displayName?: unknown; icon?: unknown }) => ({ name: b.displayName, icon: typeof b.icon === 'string' && b.icon.startsWith('/') && !b.icon.startsWith('//') ? 'https://leetcode.com' + b.icon : b.icon })).filter((b: { name: unknown; icon: unknown }) => typeof b.name === 'string' && typeof b.icon === 'string' && b.icon.startsWith('https://'));
    if (Object.keys(out).length <= 2) throw new Error('No usable fields');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=30, stale-while-revalidate=30');
    res.status(200).json(out);
  } catch {
    res.status(503).json({ error: 'Live data temporarily unavailable' });
  }
}
