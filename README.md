# Fireheart Films Website

Polished cinematic website for Fireheart Films, built with Next.js, React, TypeScript, and vinext.

## Media Is Included

All web-ready media needed for the site is copied into this project, except reel clips that are intentionally embedded from YouTube:

- Images and posters: `public/media/images/`
- Videos: `public/media/videos/`
- Social preview image: `public/og.png`

The original files in Downloads are not required for the website to run. Large video files can be replaced with YouTube links in `app/site-content.ts` to keep the repo lighter.

## Run Locally

```powershell
npm install
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Build Check

```powershell
npm run build
```

## Put It On GitHub For A Test

1. Create a new empty GitHub repository named something like `fireheart-films`.

2. Do not drag-copy the whole Windows folder into GitHub. Use Git from this project folder so ignored generated folders stay out of the upload.

3. In PowerShell, from this folder:

```powershell
cd "C:\Users\User\Documents\Fireheart Website"
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/fireheart-films.git
git push -u origin main
```

If `origin` already exists, use:

```powershell
git remote set-url origin https://github.com/YOUR-GITHUB-USERNAME/fireheart-films.git
git push -u origin main
```

## Hosting Note

This project is a Next/vinext app, so GitHub Pages is not the best test host. GitHub Pages only serves static files and will not run the server build correctly.

For an online test from GitHub, push the repo to GitHub, then connect that repo to a host that supports Next-style apps, such as Vercel, Netlify, Cloudflare Pages, or your current private Sites deployment.

Current private test deployment:

```text
https://fireheart-films.miroben8.chatgpt.site
```

## Editable Content

Most website text, project details, team order, gallery items, and reel video paths are in:

```text
app/site-content.ts
```

## Important

Do not commit `node_modules`, `dist`, `.vinext`, `.wrangler`, or `outputs`. They are generated folders and are already ignored by Git.
