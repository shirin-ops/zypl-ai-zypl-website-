# zypl.ai website

Marketing site for zypl.ai — Next.js 15 (App Router), Tailwind CSS 4, Framer Motion.

Pages: Home · Lucid (interactive demo) · zypl.admin (decision simulator) · zGAN & zEDGE · R&D · About us · Careers · News · Contact.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Deploy: import this repository in Vercel (framework preset: Next.js, no extra settings).
Content lives in `src/lib/data.ts` (news, team, jobs, partners) and in the page files under `src/app`.
