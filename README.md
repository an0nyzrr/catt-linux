# CATT Linux — UI foundation

Linux-first Electron + React + TypeScript starter. The feed contains sample preview content and is not connected to TikTok.

## Run

```bash
npm install
npm run electron:dev
```

## Build Linux packages

```bash
npm run dist:linux
```

Outputs: AppImage, deb and rpm in `release/`.

## Current status

- Implemented: desktop shell, sidebar navigation, home/feed visual foundation.
- Placeholder: Discover, Saved, Downloads, Plugins and Settings.
- Not implemented: TikTok authentication/API, real feed, media downloads, plugin runtime.

Electron uses context isolation, sandboxing and disables Node integration.