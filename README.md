# Animeztash — starter website

A responsive, dark black-and-purple anime discovery website starter. It is designed to be edited on Android and deployed as a static site.

## Included
- Mobile-responsive home page
- Search, genre and audio-language filters
- Anime title cards and episode schedule placeholder
- Player modal that can play a licensed video URL
- No third-party ad scripts or trackers

## Important
The included catalog is fictional demo content. It does not include anime episodes, copyrighted posters, or streaming feeds. Add only artwork, metadata, and video files you own or are licensed to distribute.

## Preview on Android
1. Download and extract the ZIP.
2. Open `index.html` in a browser, or upload the folder to a GitHub repository.
3. For a public website, enable GitHub Pages in the repository's Settings → Pages, or deploy the folder to Cloudflare Pages.

## Add a title
Edit the `anime` array in `app.js`. Each item supports:
- `title`
- `genre`
- `audio` (e.g. `["Hindi", "Japanese"]`)
- `status`
- `year`
- `description`
- `poster` (public image URL you have permission to use)
- `videoUrl` (direct URL to a licensed MP4 or compatible HLS stream)

For reliable public streaming, store licensed video files with a video hosting/CDN provider that supports your audience's regions, bandwidth needs, and streaming format. Do not put private API keys or provider secrets in `app.js`.

## What this starter does not include yet
- Admin login or upload panel
- Database / CMS
- Automated episode metadata feed
- Payment/subscription system
- Video transcoding, DRM, or CDN configuration

Those require a backend and service accounts. The static starter is the first deployable front-end milestone.
