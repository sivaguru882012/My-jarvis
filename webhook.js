export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { url, phone, message, name } = req.body || {};
  if (!url || typeof url !== 'string' || !url.startsWith('https://')) {
    return res.status(400).json({ error: 'A valid HTTPS webhook URL is required.' });
  }

  try {
    const target = new URL(url);
    if (phone) target.searchParams.set('phone', String(phone));
    if (message) target.searchParams.set('message', String(message));
    if (name) target.searchParams.set('name', String(name));

    const response = await fetch(target.toString(), { method: 'GET' });
    return res.status(200).json({ ok: response.ok, status: response.status });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Failed to trigger webhook' });
  }
}
