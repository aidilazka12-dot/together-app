# Architecture

Vite builds a React TypeScript SPA with Tailwind and React Router. src/main.tsx owns routes and preferences. src/screens.tsx renders reusable read-only cards from injected view data. src/copy.ts holds English and Indonesian labels. src/sample.ts produces fictional summaries only in development and explicit UAT builds. src/uat.tsx owns the foundation checklist and its dictionary. Appearance, language and manual reports use browser local storage. The simulated profile lives in memory.

src/domain.ts defines future entities and repository boundaries. No adapter is active. Future Supabase PostgreSQL policies must bind authenticated accounts to household membership, apply visibility rules and cover realtime reads. Use private buckets and authorized short-lived access. Validate confirmed purchases server-side in one transaction with unique idempotency keys and reconciliation of shopping purchase IDs against receipt lines. Never trust client household IDs or confirmation flags alone.

VITE_ settings are public. Never expose a service role or provider secret. The production worker has no fetch handler, cache or push behavior. Keep private media and APIs out of caches. Future Cloudflare Pages hosting needs SPA fallback for deep links, HTTPS and root scope. GitHub is the intended version control host. No deployment configuration or backend is active.
