# KoolControl

KoolControl is a static web application for controlling a KoolNova system from desktop and mobile browsers, including as an installable Progressive Web App (PWA).

## Getting started with Docker

Docker Engine (or Docker Desktop) and Docker Compose are required.

### Use a published image

Once a release has been published, run:

```bash
docker run --rm -p 8080:80 ghcr.io/mikavero/koolcontrol:latest
```

Open http://localhost:8080. Replace `latest` with an exact release tag (for example, `v1.0.0`, if published) for reproducible deployments.

### Build from source

```bash
git clone https://github.com/mikavero/koolcontrol.git
cd koolcontrol
docker compose up --build -d
```

Open http://localhost:8080.

The included Compose file builds the application from the checked-out source. To use a different host port:

```bash
PORT=8081 docker compose up --build -d
```

To update a source-based deployment or stop it:

```bash
git pull
docker compose up --build -d
docker compose down
```

No server-side database, persistent application volume, or API credentials are required. For remote deployments, terminate HTTPS using a reverse proxy or other trusted HTTPS endpoint. HTTPS is required for PWA service workers outside localhost.

## Local development

Requirements: Node.js 22 (latest patch release) and npm.

```bash
npm ci
npm run dev
npm run test
npm run build
npm run preview
```

## Architecture

- Vue 3, TypeScript, Vite and Tailwind CSS.
- Client-side routing and PWA support.
- Multi-stage Docker build: Node.js builds the application into `dist/`; Caddy serves the static output over HTTP on container port 80.
- Caddy provides SPA fallback, compression, long-lived caching for versioned assets and revalidation for HTML and other files, including the service worker.

The application calls `https://api.koolnova.com` directly. The access token is stored in browser `localStorage` under `koolcontrol_token`. Authentication state is specific to the browser origin; switching hostnames requires signing in again.

## Static hosting

`npm run build` writes the production site to `dist/`. Publish that directory on any compatible static host. `public/_redirects` enables SPA routing on hosts that support that file.

## CI and releases

GitHub Actions validates pull requests and pushes to `main` by running tests, building the application and container, and smoke-testing HTTP and SPA routing.

Pushing a version tag triggers the container release workflow:

```bash
git tag v1.0.0
git push origin v1.0.0
```

Use a new, unused version tag for each release. The workflow runs tests and builds before publishing multi-platform images (linux/amd64 and linux/arm64) to GitHub Container Registry:

- `ghcr.io/mikavero/koolcontrol:v1.0.0` — exact release tag.
- `ghcr.io/mikavero/koolcontrol:latest` — most recently published stable release.
- Prerelease tags (for example, `v1.1.0-rc.1`) do not update `latest`.

Package visibility must be set to public to allow anonymous pulls. Release publishing does not deploy the application to a server.

## License

MIT.
