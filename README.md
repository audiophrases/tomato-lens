# 🍅 Tomato Lens

A lightweight Chrome extension that displays Rotten Tomatoes critics' scores, genres and age classifications directly on websites as you browse.

**Current version: 0.3.1**

Example tooltip: **Comedy · PG · 🍅 75%** (illustrative).

## Features

- Automatic hover detection for movie and TV titles.
- Compact tooltips with genre, US age classification and Tomatometer score.
- Recognition of titles with release years and technical suffixes.
- Exact title matching and disambiguation of remakes.
- Native top-layer positioning above ordinary website overlays.
- Temporary suppression of competing HTML title tooltips.
- Alt + hover, selected-text context menu and manual search.
- Adjustable hover delay, website exclusions and local caching.
- No API key, account or separate backend required.

## Installation

1. Download this repository as a ZIP and extract it, or clone it with `git clone https://github.com/audiophrases/tomato-lens.git`.
2. Open `chrome://extensions/` in Chrome.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the extracted repository folder containing `manifest.json`.
5. Refresh the websites where you want to use Tomato Lens.

To update, download the latest source or run `git pull`, reload the extension in Chrome, then refresh your tabs.

## Usage

Hover over a recognized movie or series title. If automatic detection misses a title, try Alt + hover, select the text and use the context menu, or search from the extension popup. Press Escape to dismiss the tooltip.

## Privacy and permissions

The extension runs a content script on HTTP and HTTPS pages to recognize titles. Only queried titles are sent to Rotten Tomatoes; whole page contents are not uploaded. No analytics, tracking service or separate backend is used. Search and rating results are cached locally for 12 hours, with a maximum of 200 entries. Automatic detection can be disabled or excluded per domain.

The extension uses Chrome storage, context menus, activeTab and scripting permissions. Its explicit remote host permission is limited to Rotten Tomatoes.

## Development and testing

The extension itself requires no dependencies or build step. Browser integration tests use Node.js and Playwright:

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node browser-test.cjs
```

Tests cover live metadata extraction, automatic hovering, title disambiguation, compact rendering, overlay priority and native title-tooltip suppression. Live tests may need updating if Rotten Tomatoes changes its data or markup.

## Limitations

Automatic title recognition is heuristic. Some websites and localized titles may require manual lookup. Age classifications are US ratings, not local equivalents. Unavailable scores are displayed as N/A. Browser interface elements and modal dialogs may retain priority over the extension.

## Disclaimer

Tomato Lens is an independent, unofficial project and is not affiliated with Rotten Tomatoes or Fandango. Ratings and related metadata belong to their respective providers. Use is subject to applicable third-party terms. This repository does not include a dataset of Rotten Tomatoes ratings.
