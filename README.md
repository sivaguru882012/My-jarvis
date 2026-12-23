# J.A.R.V.I.S. — Personal AI Assistant (Vercel Ready)

## Features
- Modern glassmorphism Command Deck with animated Arc Reactor orb (Idle / Listening / Thinking / Speaking states)
- Voice + Text input supporting **English, Tamil, and Tanglish** (`en-IN`, `ta-IN`, `en-US`)
- **WhatsApp Action Hub**: Match saved names/aliases (e.g., `"WhatsApp la Amma ku hello nu message pannu"`) → instant `wa.me` link OR silent sending via Meta WhatsApp Cloud API (`/api/whatsapp`)
- **Phone Control**: Dialer (`tel:`), SMS (`sms:`), YouTube/Maps/Email launchers, plus **MacroDroid / Tasker** webhook proxy (`/api/webhook`) for Android OS-level controls
- **Gemini AI Backend (`/api/chat`)**: Serverless function returning structured JSON actions
- Notes, Focus Timer with chime, System Diagnostics, and Vercel Deploy Checklist

## Deploy to Vercel (3 minutes)
1. Push this folder to a **private GitHub repo**.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo (Framework Preset: **Other**).
3. Under **Settings → Environment Variables**, add:
   - `GEMINI_API_KEY` (from Google AI Studio)
   - *(Optional)* `WHATSAPP_TOKEN` & `WHATSAPP_PHONE_NUMBER_ID` (from Meta Developers) for automatic background WhatsApp sending.
4. Click **Deploy**.
5. Open your Vercel HTTPS URL on your phone, tap **Add to Home Screen**, replace the sample contacts with real numbers, and turn on **Use Vercel AI Brain** in the **Vercel Setup** tab!

## Important Phone Control Note
Mobile browsers block websites from silently opening private apps or toggling OS settings.
- For **WhatsApp**: use the built-in **Open WhatsApp** (`wa.me`) button for zero-setup messaging, OR add Meta WhatsApp Cloud API keys for automated background sending.
- For **Android OS toggles (Flashlight, WiFi, DND, Open App)**: install **MacroDroid**, create a Webhook trigger, and paste its `https://trigger.macrodroid.com/...` URL in the **Phone Control** tab.
