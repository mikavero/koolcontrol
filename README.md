# KoolControl

[![CI](https://github.com/mikavero/koolcontrol/actions/workflows/ci.yml/badge.svg)](https://github.com/mikavero/koolcontrol/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

A lightweight, self-hosted web app for controlling KoolNova climate systems from desktop and mobile.

Built with Vue 3, TypeScript and Vite. Installable as a Progressive Web App (PWA).

## Getting started

### Docker

Once the first container release is published:

```bash
docker run -d --name koolcontrol -p 8080:80 ghcr.io/mikavero/koolcontrol:latest
```

Open [http://localhost:8080](http://localhost:8080).

Images support AMD64 and ARM64. Use a versioned tag for reproducible deployments.

### Docker Compose (from source)

```bash
git clone https://github.com/mikavero/koolcontrol.git
cd koolcontrol
docker compose up --build -d
```

Set `PORT` to override the default host port (8080).

No backend or database is required. Use HTTPS for PWA installation on remote hosts.

## Development

Requires Node.js 22 (latest patch) and npm.

```bash
npm ci
npm run dev
```

```bash
npm run test    # Run tests
npm run build   # Build for production
npm run preview # Preview the production build
```

The build output in `dist/` can also be deployed to any static host with SPA fallback support.

## How it works

KoolControl communicates directly with the KoolNova API. Authentication tokens are stored locally in the browser. The Docker image serves the static application using Caddy.

## Releases

Version tags trigger GitHub Actions to publish container images to [GHCR](https://github.com/mikavero/koolcontrol/pkgs/container/koolcontrol). The `latest` tag tracks the most recently published stable version.

## License

[MIT](LICENSE)
