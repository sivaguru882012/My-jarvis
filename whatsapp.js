export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = process.env.WHATSAPP_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (!token || !phoneNumberId) {
    return res.status(500).json({
      error: 'WHATSAPP_TOKEN or WHATSAPP_PHONE_NUMBER_ID missing in Vercel Environment Variables. Use Open WhatsApp (wa.me) button instead.'
    });
  }

  const { to, message } = req.body || {};
  const digits = String(to || '').replace(/[^\d]/g, '');

  if (!digits || !message) {
    return res.status(400).json({ error: 'Both recipient phone number (to) and message are required.' });
  }

  try {
    const response = await fetch(`https://graph.facebook.com/v20.0/${phoneNumberId}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: digits,
        type: 'text',
        text: { body: String(message) }
      })
    });

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data?.error?.message || 'WhatsApp Cloud API error' });
    }

    return res.status(200).json({ ok: true, id: data?.messages?.[0]?.id || null });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Network error' });
  }
}
