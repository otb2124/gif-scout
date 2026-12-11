# GIF Scout

[![CI/CD](https://github.com/otb2124/gif-scout/actions/workflows/ci.yml/badge.svg)](https://github.com/otb2124/gif-scout/actions/workflows/ci.yml)

A small practice app for searching GIFs through the [GIPHY API](https://developers.giphy.com), built with Angular 20 and server-side rendering.

## Features

- Search GIFs by keyword (the query is kept in the URL)
- View details: title, author, date added to GIPHY, dimensions and file size
- Copy a GIF’s link or download the file

## Tech stack

Angular 20 (standalone components, signals, zoneless), Angular SSR with Express, Tailwind CSS 4, Karma and Jasmine, Docker, GitHub Actions.

## Getting started

You need Node.js `^20.19.0`, `^22.12.0` or `^24.0.0`, and a free [GIPHY API key](https://developers.giphy.com/dashboard/).

```bash
git clone https://github.com/otb2124/gif-scout.git
cd gif-scout
npm ci
```

Create `src/environments/env.ts` (it is ignored by Git):

```ts
export const environment = { giphyApiKey: 'YOUR_API_KEY' };
```

Start the development server and open <http://localhost:4200>:

```bash
npm start
```

## Scripts

| Command | Description |
| --- | --- |
| `npm start` | Run the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run serve:ssr:gif-scout` | Serve the production build on port 4000 |
| `npm test` | Run unit tests in watch mode (requires Chrome) |
| `npm test -- --watch=false` | Run unit tests once |

To serve the production build locally, set `NG_ALLOWED_HOSTS=localhost` so server rendering is allowed. In PowerShell:

```powershell
$env:NG_ALLOWED_HOSTS = "localhost"
npm run serve:ssr:gif-scout
```

## Docker

Create the environment file first, then run:

```bash
docker compose up --build
```

Open <http://localhost:4000>. When deploying to a domain, add it to `NG_ALLOWED_HOSTS` in the `Dockerfile`.

## Project structure

```
src/app/
├── core/          # GIF model and services (API, clipboard, download)
├── features/
│   ├── components/  # search bar, grid, card, actions, loader
│   └── pages/       # search page, GIF details page
└── testing/       # test data
```

## CI/CD

The [workflow](.github/workflows/ci.yml) runs on pushes to `master` and on pull requests: **build → test → deploy**. The deploy stage runs only on pushes and is currently a placeholder.

The build job reads the `GIPHY_API_KEY` repository secret.

## A note on the API key

The key is compiled into the browser bundle, so anyone using the app can see it. Don’t publish builds or Docker images containing a key you need to keep private. 
Beta keys are limited to 100 requests per hour.

## Author

Orest Brukhal

Powered by GIPHY.