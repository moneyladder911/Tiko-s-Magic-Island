# Tiko's Magic Island

V7 is a static, child-friendly learning website. Cloudflare Workers builds and serves the public assets. No database, account system or advertising trackers are used. Optional progress is stored only on the device; the family can disable saving or reset progress.

## Add an episode
1. Export a numbered video and JPEG thumbnail: `episode-10.mp4` and `episode-10.jpg` (keep files within the hosting limits).
2. Upload both files at repository root.
3. Add an entry to `episodes.json` with the new positive unique numeric id, title, tag, length, and desc. Existing records are the template. Update the files in one commit. The latest version of the local catalogue is loaded automatically by the website.
4. Cloudflare deploys the commit when Git integration is active. Verify the video and thumbnail on the public website.

YouTube publication alone does not add an episode. The locally hosted videos are not fetched from YouTube.

## Local preview
Run `python3 -m http.server 8080` from the repository. Open http://localhost:8080. Offline games are available after the service worker successfully pre-caches required artwork. Videos require connectivity. The install prompt varies by device/browser. The original character video voices are not part of the browser read-aloud; it uses available device voices.

## Deployment
The existing Cloudflare build step copies images/videos and index.html. Wrangler's custom build additionally copies the app manifest, service worker, icons and episode catalogue into the same public asset directory.
