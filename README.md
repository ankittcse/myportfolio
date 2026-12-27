# Ankit Kishor | Software Engineer

[View portfolio](https://ankitkishor.netlify.app/)

My portfolio covers backend engineering, cloud infrastructure and deployment automation. It includes an interactive grid fault simulation, project case studies and Blender illustrations.

## Local development

Use Node.js 22 and run `npm ci`, then `npm run dev`. Open http://localhost:3000.

## Deploy

Run `npm run build` to export the static site to `out/`. Netlify reads the build and publish settings from `netlify.toml`. No secrets are required. The contact form opens a draft in the visitor's mail app. Public GitHub activity loads when the API is available.

Project content lives in `app/data.ts`, illustrations and the downloadable résumé in `public/`, and the Blender source in `design/render.py`.
