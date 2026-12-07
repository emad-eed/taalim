# TAALIM (تعلّيم)

Arabic-first (RTL) learning platform for Egyptian students, built for Emad Eed.

## Structure
- `app/` — the deployed front-end (static site served by a Cloudflare Worker). Book page images are not in the repo.
- `worker/` — the AI worker (`ai-proxy.js`): curriculum search, exam generation, page transcription with caching (`page_text` table), usage logging.
- `build/` — source used to build the front-end bundle.

## Deploy
- App: `cd app && npx wrangler deploy`
- Worker: `cd worker && npx wrangler deploy`

## Notes
- No secrets are stored in this repository. Runtime secrets (`AI_API_KEY`, tokens) are set with `wrangler secret put`.
- Curriculum PDFs and page images are not part of this repository.
