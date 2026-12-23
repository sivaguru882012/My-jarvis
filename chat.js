export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GEMINI_API_KEY is not configured in Vercel Environment Variables.' });
  }

  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  const { prompt, contacts = [] } = req.body || {};

  if (!prompt || typeof prompt !== 'string') {
    return res.status(400).json({ error: 'Missing prompt' });
  }

  const contactList = contacts
    .map(c => `${c.name} (${c.phone})${c.aliases?.length ? ` [aliases: ${c.aliases.join(', ')}]` : ''}`)
    .join('\n');

  const systemInstruction = `You are J.A.R.V.I.S., a crisp, helpful personal AI assistant that understands English, Tamil, and Tanglish (Tamil in English script).
Saved contacts:
${contactList || 'None'}

Respond strictly as JSON with this shape:
{
  "reply": "Short friendly reply in the user's language/style (English or Tanglish).",
  "action": null | {
    "type": "whatsapp" | "call" | "sms" | "link",
    "name": "Contact Name (for whatsapp/call/sms)",
    "phone": "+91... (exact phone from saved contacts)",
    "message": "Clean message text (for whatsapp/sms)",
    "label": "Button label (for link)",
    "url": "https://... (for link)"
  }
}`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.4
          }
        })
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: data?.error?.message || 'Gemini API error' });
    }

    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    const parsed = JSON.parse(rawText);
    return res.status(200).json({
      reply: parsed.reply || 'Done.',
      action: parsed.action || null
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}
