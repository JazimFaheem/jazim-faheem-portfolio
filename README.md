# Jazim Faheem — Professional Portfolio

A dark, responsive personal portfolio built with Next.js App Router, TypeScript and custom CSS. Designed for deployment on Vercel.

## Local development

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Create a new GitHub repository, e.g. `jazim-faheem-portfolio`.
2. Upload/push the contents of this folder to the repository root.
3. In Vercel, choose **Add New → Project**, import the repository and keep the detected Next.js settings.
4. Deploy. Vercel will provide a `*.vercel.app` URL.
5. In Vercel → Project → Settings → Domains, optionally assign a preferred `*.vercel.app` project domain if available.

## Personalize before public launch

- Confirm the role descriptions and project summaries are accurate and approved for public disclosure.
- Add a professional headshot and a downloadable CV if desired.
- Replace the LinkedIn link in `components/portfolio.tsx` with your exact profile URL.
- Confirm the email address and certification status. The certification list is deliberately flagged for verification; remove any credential that is not current or accurate.
- Update `metadataBase` in `app/layout.tsx` to the final deployed URL.
- Add any client logos only with permission.

## Content notes

Project descriptions are generalized to avoid exposing client-confidential information. The stated 500+ user and 200+ endpoint figures reflect previously provided professional background and should be checked against the exact scope you are comfortable publishing.
