# GAP International

Bilingual consulting website rebuilt from GAP International's Google Sites prototype. The standalone project uses React 19, TypeScript, TanStack Start and Router, Vite, Tailwind CSS 4, and Radix Dialog.

Use Node 22.12 or later and pnpm 11. Install dependencies with `pnpm install --frozen-lockfile`. Start development with `pnpm dev`. Run `pnpm build` to prerender the static site into `dist/client` and `pnpm typecheck` to check TypeScript.

Edit the English and French copy and the inquiry recipient in `src/content.ts`. Inquiries open a draft in the visitor's email app and provide a copyable fallback. Case study results are attributed to the source prototype.
