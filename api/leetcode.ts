// Public, fixed-account data only. No credentials or user-controlled upstream URL.
export default async function handler(_req: unknown, res: {status:(n:number)=>{json:(v:unknown)=>void};setHeader:(k:string,v:string)=>void}) {
 try {
 const upstream=await fetch('https://leetcode.com/graphql',{method:'POST',headers:{'Content-Type':'application/json'},signal:AbortSignal.timeout(7000),body:JSON.stringify({query:'query Portfolio($username: String!) { allQuestionsCount { difficulty count } matchedUser(username: $username) { profile { ranking } submitStatsGlobal { acSubmissionNum { difficulty count } } userCalendar { activeYears streak totalActiveDays submissionCalendar } badges { displayName icon } activeBadge { displayName icon } } }',variables:{username:'Sanjeev_K13'}})});
 if(!upstream.ok) throw new Error('upstream unavailable');
 const {data,errors}=await upstream.json(); const u=data?.matchedUser;
 if(errors?.length||!u?.submitStatsGlobal?.acSubmissionNum||!u.userCalendar||!Array.isArray(u.badges)) throw new Error('incomplete profile');
 const calendar=JSON.parse(u.userCalendar.submissionCalendar);
 const badges=u.badges.map((b:{displayName:string;icon:string})=>({name:b.displayName,icon:typeof b.icon==='string'&&b.icon.startsWith('/')&&!b.icon.startsWith('//')?'https://leetcode.com'+b.icon:b.icon})).filter((b:{icon:string})=>typeof b.icon==='string'&&/^https:\/\/(leetcode\.com|assets\.leetcode\.com|leetcode\.com\.cn)\//.test(b.icon));
 res.setHeader('Cache-Control','public, max-age=0, s-maxage=15, must-revalidate');
 res.status(200).json({counts:u.submitStatsGlobal.acSubmissionNum,totals:data.allQuestionsCount,rank:u.profile.ranking,calendar,activeDays:u.userCalendar.totalActiveDays,streak:u.userCalendar.streak,badgeCount:u.badges.length,badges,activeBadge:u.activeBadge?.displayName??null,fetchedAt:new Date().toISOString()});
 } catch {res.setHeader('Cache-Control','no-store');res.status(503).json({error:'LeetCode data temporarily unavailable'});}
}
