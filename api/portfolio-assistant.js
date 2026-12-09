export default async function handler(req, res) {
  if (req.method !== 'POST' && req.method !== 'GET') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') {
    return res.status(200).json({ status: 'ready', mode: 'deterministic-fallback', message: 'JARVIS portfolio guide is available in the browser.' });
  }
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const question = typeof body.question === 'string' ? body.question.trim().slice(0, 500) : '';
  if (!question) return res.status(400).json({ error: 'A question is required.' });
  return res.status(200).json({
    status: 'fallback',
    mode: 'deterministic-fallback',
    answer: 'Cloud AI is not configured. Please use the instant portfolio guide in the browser for verified information about projects, skills, experience and contact details.'
  });
}