# JoNetwork 🇯🇴
Jordan event discovery by Samer Tallauze. Production: https://jonetwork.samertall.com.
## Deployment
Next.js on Vercel, deployed from the main branch. Cloudflare is authoritative for the custom subdomain. The interface reads from data/catalog.json (also served at /api/catalog). No private credentials or public catalog write endpoints.
## Daily refresh
Owner-authorized ChatGPT automation runs at 07:00 Asia/Amman. It checks Arabic and English public sources across all 12 governorates, verifies dates, merges additions and corrections into data/catalog.json, preserves stable IDs and unexpired records, and commits to main using GitHub authorization. Vercel builds the commit and publishes the updated catalog. Verify that production serves the new catalog before reporting success. Preserve the last good catalog if any stage fails.
## Local development
npm install
npm run dev
npm run build
