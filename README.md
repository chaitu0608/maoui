# maoui

Cat stickers for people who have to circle back.

Live (after Pages deployment): https://chaitu0608.github.io/maoui/

Run `npm install`, `npm run dev`, `npm run validate`, `npm run build`. Placeholder assets are generated before validation and build. Enable Settings → Pages → Source: GitHub Actions. Add packs in `public/stickers/manifest.json` and place their assets under public. Placeholder art is programmatically drawn, not final AI art. MIT code license.

## Sticker maker

Open `#/maker` from the navigation. Pick a local image or a sticker from a pack. JPG, PNG and WebP work in modern browsers; HEIC requires native browser decoding. Drag the photo, adjust scale/rotation and outline, add a caption, then prepare an export. WebP is encoded at progressively lower quality until it is strictly below 100,000 bytes; unsupported encoders or images that cannot meet the limit can still be saved as PNG. Export has a transparent 512×512 canvas and fits visible pixels inside a 16px safe margin. Add 3–30 compliant stickers to an in-memory pack and download a ZIP or importer-compatible .wastickers archive. No photos are uploaded. Background removal runs locally using IMG.LY; the model/runtime may be downloaded from the library's CDN on first use. You can skip removal or continue offline without it. The dependency is AGPL-licensed; review its licensing terms before distributing the app. Code in this repository is MIT unless otherwise specified. Importer compatibility is not guaranteed.

Run `npm test` for the size-limit and archive tests. Session packs are not persistent across reloads.

## PWA

The build generates app icons from the first pack tray with Sharp (`npm run assets && npm run pwa:icons`). Vite uses /maoui/ on GitHub Actions and / locally. To simulate GitHub Pages on a local machine:

```sh
npm install
npm test
MAOUI_BASE=/maoui/ npm run build
npm run preview
```

Open http://localhost:4173/maoui/. In Chrome DevTools → Application → Manifest, check the icons, scope, start URL and installability. In Service Workers, verify the worker controls /maoui/. Visit packs, preview images, download ZIP and .wastickers files while online, then toggle Offline and reload. Cached images and previously downloaded archives should work; never-visited files require network. Inspect Cache Storage for the shell, manifest, images and archives. Disable offline, deploy a new build, then verify the refresh prompt. On Android Chrome install the PWA and share an image from Gallery to maoui; confirm it opens the maker and consumes the local one-time share inbox. iOS Safari offers manual Add to Home Screen; Android share target is not supported on iOS. To repeat first-time installation tests, clear site data. The first background-removal run may need network; the model is not precached. The offline cache is subject to browser storage eviction.

On GitHub Pages select Settings → Pages → Source: GitHub Actions. After deployment repeat the above checks at https://chaitu0608.github.io/maoui/. No backend is required. Lighthouse and physical-device install/share tests should be run on the deployed build.
