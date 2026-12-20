# 24/7 Zero-Approval 2D Explainer Pipeline ($0 Cloud)

Runs automatically on GitHub Actions every day at **06:00 UTC (07:00 WAT)** to research viral topics, script 5–14 minute high-retention 16:9 explainers, generate voiceover, render flat 2D animations with your white circle-head / blue-hoodie hero, run automated QA (`cinema_qa_audit.py`), and upload directly to Google Drive.

## One-Time Setup (GitHub Repository Secrets)
Go to **GitHub Repo → Settings → Secrets and variables → Actions → Secrets** and add:

| Secret | Required? | Cost | Where to Get It |
| :--- | :--- | :--- | :--- |
| `GEMINI_API_KEY` | **Yes** (for unique 5–14 min scripts) | **Free tier** | [Google AI Studio](https://aistudio.google.com/apikey) *(Note: consumer Gemini AI Pro web plan is separate from API keys, so grab the free API key from AI Studio)* |
| `GDRIVE_SERVICE_ACCOUNT_JSON` | **Yes** (for auto Drive upload) | **Free** | Google Cloud Console → Create Service Account → Download JSON key → Share your Drive folder (`What-If Studio — 2D Pilots`) with the service account email as **Editor** |
| `CF_ACCOUNT_ID` & `CF_API_TOKEN` | Optional | **Free** (10k neurons/day) | Cloudflare Workers AI (`flux-1-schnell`) for chapter opener backgrounds |
| `HF_TOKEN` | Optional | **Free tier** | Hugging Face Inference API fallback |

*Voiceover (`edge-tts`) and YouTube/Google topic research are **100% free with zero API keys**.*

## How to Pause or Resume Anytime
Go to **Settings → Secrets and variables → Actions → Variables**:
- Create variable `PAUSE_AUTOMATION` = `true` to pause all scheduled runs instantly.
- Set `PAUSE_AUTOMATION` = `false` (or delete it) to resume 24/7 operation.

## Manual Run Anytime
Open **Actions → 24/7 Auto 2D Explainer Pipeline → Run workflow**, choose `target_minutes` (`5` to `14`), and click **Run workflow**.
