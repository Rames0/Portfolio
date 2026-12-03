# Ramesh Maharjan Portfolio

The portfolio runs on Next.js 16 and React 19. The homepage features a skippable 3D cube, a portrait, project case studies, a downloadable CV, and a contact form.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Add `?skip` to bypass the intro or `?motion=off` for a static presentation. The page also respects the device’s reduced-motion setting. Configure EmailJS using the three public settings in [.env.example](.env.example). If delivery fails, the visitor can open a prepared email. Add permissioned quotes to `recommendations` in `src/lib/recommendations.ts` to display the optional section.

## Checks

```bash
npm run typecheck
npm run lint:3d
npm run build
```

`npm run lint` checks the entire existing `src/` tree. It currently reports formatting issues in unrelated files; `lint:3d` checks the files changed for this integration.

The contact route validates requests and permits three valid attempts per ten minutes. Configure both Upstash REST variables in the hosting environment for atomic limits shared by all function instances. Without them the limit applies per warm process. On hosts other than Vercel and Netlify the fallback bucket is shared. Enable non-browser requests in EmailJS account security and set the server-only EMAILJS_PRIVATE_KEY if private authorization is enabled. Test delivery to the configured template recipient after deployment.
