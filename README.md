# Tiko's Magic Island — V13

A static, child-friendly learning platform with 17 dedicated pages: Home, Friends, Island, Watch, Adventures, Play & Learn, Passport, Stories, Create, About, Parents, Entertainment, Learning, Educators, Studios, Partnerships and Grand Prix. The studio portfolio showcases existing original episodes; commercial inquiries are prepared on-device and sent by the adult visitor via the existing Instagram profile. The free learning paths, mini lessons and race mode require no account. Each page has a real URL, distinct HTML entry and page title. Client-side navigation preserves the current session's progress; direct URLs, refresh, and the browser's back/forward buttons work. No database, account system or advertising trackers are used. Device-only saving remains optional.

## Add an episode
1. Export a numbered video and JPEG thumbnail (or optimized WebP): `episode-10.mp4` and `episode-10.jpg` (keep files within the hosting limits).
2. Upload both files at repository root. If you upload a WebP thumbnail with the same episode number, the build prefers it; otherwise the JPEG works.
3. Add an entry to `episodes.json` with a positive unique numeric id, title, tag, length, and desc. Existing records are the template. Add the matching Polish title, description and category in `polish-data.mjs`. The build validates the video, poster and translation and generates the English fallback from the catalogue. Update the files in one commit.
4. Cloudflare deploys the commit when Git integration is active. Verify the video and thumbnail on the public website.

YouTube publication alone does not add an episode. The locally hosted videos are not fetched from YouTube.

## Build and preview
From the repository root run `node build-site.mjs` and `python3 -m http.server 8080 --directory public`. Open http://localhost:8080. The build writes separate route directories to `public/` with a shared set of assets. Edit the root index.html source rather than individual generated pages.

Run `node tests/logic-test.js` and, after building, `node tests/service-worker-test.js` to check existing games, story quests, route logic and progressive offline caching. The installer uses available browser/device voices, not original character voice recordings. Streamed videos require internet.

## Deployment
Cloudflare's Wrangler custom build runs the build script before deployment; Vercel also uses the same script and public output directory. Both serve the actual subpage files. Existing root hash bookmarks such as `/#learn` and `/#island` redirect client-side to dedicated paths.

V9 retains V8 game IDs, routes and optional progress storage. New learning paths use the original activities; Grand Prix is a turn-based educational matching game with four fixed cars and three five-gate courses (no timer, separate session progress). The corporate pages do not list unverified clients or prices. No form backend: the adult brief is generated locally, copied by the visitor and sent via Instagram.

## V10 — Polish edition and original artwork
The homepage now uses seven separate purpose-built illustrations; the studio workstation is conceptual artwork and does not depict a claimed physical studio. The PL switch links to eight dedicated Polish pages under /pl/: homepage, island, games, books, films, creativity, parents and studio. The six new Polish games contain five practice questions each. All four storybooks are translated, including optional device-provided Polish text-to-speech; original videos remain in English with Polish titles and descriptions. The Polish canvas supports drawing and local image download. Polish activity completion is session-only, separate from the optional English passport.
Polish route markup is built from build-polish.mjs, polish-data.mjs and polish.css. Runtime interaction is in polish.js. Run node tests/polish-test.mjs after rebuilding and node tests/polish-games-test.mjs for game-player logic. The English experience is preserved. No new accounts, advertising trackers or backend collection.

## V11 — mobile performance and puzzle fix
Artwork uses optimized WebP with responsive smaller mobile hero/card variants; original JPEG files are retained for compatibility and wallpaper downloads. Only the active hero is prioritized on the homepage; other images decode asynchronously and load lazily. The creative canvas and episode catalogue initialize when needed. The service worker starts with a single lightweight offline fallback instead of fetching the entire island. Visited files are cached progressively; parents can explicitly save the whole island for offline games, stories and original wallpaper downloads. Videos are always streamed on demand. The picture puzzle uses a full-width square 3×3 grid with explicit rows and touch/keyboard-friendly selection. The deployed custom-domain configuration is unchanged.

## V12 — expanded bilingual storybooks
Four six-page stories in English and Polish, with original plots, emotional choices, a learning takeaway and a question for reading together. The first book has a new illustrated Tico compass cover. All 24 pages per language retain device-native read-aloud and the previously optimized on-demand artwork.

## Narration
Place reviewed MP3 files at the repository root named narration-en-1-1.mp3 (language, story 1–4, page 1–6), and equivalent narration-pl files. The build detects and publishes only files that exist. Record each page heading and body, plus lesson and discussion question on page six. The player requests only the current page after pressing Read aloud, cancels on navigation, and falls back to a clearly labelled language-matched device voice when no recording exists. No API keys or per-visit generation. Use only narration audio licensed for public/commercial use.

## V13 — episode-inspired bilingual games
Four added activities (27 English and 10 Polish total): Tico’s Missing Fruit, Lulu’s Magic Doors, Bubble’s Ocean Groups (more/fewer) and animal habitats with Momo. Five challenges per activity, no timer; fruit practice allows a child to look again before answering. Existing game IDs and opt-in English passport saving are preserved. The existing shapes episode links to the door game; future catalogue entries 12 and 13 link to their matching challenges. Number-train and addition answer positions now vary. Mobile game selection focuses the selected game and Polish game selection is scrollable. No account, trackers, new assets or third-party dependencies.

## V13.1 — updated Watch catalogue
Episodes 10–13 are now available in both language editions, sorted newest first. Eleven original videos are hosted; episodes 3 and 4 still require their original MP4 files. Episode 12 and 13 link directly to the corresponding educational games. Videos are fast-start, mobile-sized H.264/AAC with original audio and existing on-screen subtitles retained.

## V13.2 — bilingual learning experience
Both language libraries now have 27 games with shared stable slugs and three skill levels. Several Polish activities are equivalent adapted exercises, rather than literal copies of every English interaction. Game links and story book/page links preserve the active activity on language switch; optional device-local completion supports both languages with the pre-existing storage key. A daily suggested challenge and skill stickers are based on locally completed games, without streaks or account requirements. The Polish Watch page uses the same lightweight poster and on-demand player pattern as English, with category filters. Matching educational episodes link to games, Grand Prix links to its race, and character cards link to the appropriate games and story. The build emits canonical metadata, social previews, robots.txt and sitemap.xml. Existing episode IDs, game IDs, stories and user-provided animation files are retained. Original episode 3 and 4 MP4s remain outstanding; no replacement footage or audio has been fabricated.

## V14 — Watch, Learn & Play
Episodes 14–20 are included in both Watch catalogues using the reviewed original or corrected animation files (18 hosted videos total; episodes 3 and 4 still need original sources). Six new five-round picture-choice games use cropped stills from the original animations or simple coconut illustrations. Each reinforces the episode vocabulary with picture choices and educational feedback, and is linked directly from the Watch card and player, with a return-to-video link in the game. Christmas episode 16 remains entertainment. Both language editions now offer 33 games with unchanged prior IDs, shared local progress and six additional learning stickers. Original video audio and burned-in subtitles are retained in mobile fast-start copies. Picture sheets are cached with offline activities. No accounts, trackers, external image dependencies or new music.

V14.1 serves the current Polish runtime and English episode manifest from versioned filenames to prevent older edge-cached assets from being combined with recent pages. Both versioned assets are included in the offline cache.
