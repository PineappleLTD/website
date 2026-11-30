# Pineapple website

Pineapple's landing page, built with Next.js and a Three.js particle animation.

## Live link

https://pineapplehacks.com/

## Local development

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
```

The site exports HTML, JavaScript, styles, fonts, and images to `out/`. To
preview the production export, serve `out/` with a static HTTP server.

## Forms

The waitlist and apply forms post emails straight to Google Forms
(`app/components/EmailForm.tsx`); responses show up in each form's
Responses tab. The form IDs are at the top of `app/components/Sidebar.tsx`.

## Hosting

Cloudflare serves `out/` as static assets (`wrangler.jsonc`) at
https://pineapplehacks.com/ and deploys on every push to `main`. To run the
Cloudflare setup locally:

```bash
npm run build
npx wrangler dev
```
