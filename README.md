# Animeztash upgrade

## Install on GitHub from Android
1. Download and extract `Animeztash-upgrade.zip`.
2. Open your repository: https://github.com/MalakAfghan/animeztash
3. Upload the three files `index.html`, `styles.css`, and `app.js` to the repository root.
4. When GitHub asks, choose **Replace** for files with the same names.
5. Commit the changes to the `main` branch.
6. Open Settings → Pages and confirm source is `Deploy from a branch`, branch `main`, folder `/(root)`.
7. Wait a few minutes, then open https://malakafghan.github.io/animeztash/

## What this version does
- Loads anime catalogue entries, posters, genres, ratings and metadata from AniList's public GraphQL API.
- Search, genre filters, sort options and detail popups.
- Responsive black/purple design for mobile.

## Important limitations
- AniList provides catalogue metadata, not licensed video streams.
- It does not reliably identify Hindi-dubbed audio tracks.
- This version does not automatically fetch playable episodes or provide streaming.
- Only embed videos you own or have explicit permission to distribute.
- Google Fonts and AniList require an internet connection.
