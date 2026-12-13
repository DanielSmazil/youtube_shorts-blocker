# YouTube Shorts Blocker

A browser extension that hides YouTube Shorts across the site (home page, search results, sidebar, channel pages) while still letting you watch a Short when sent via a link. I built it because I dislike short-form content, but I still wanted to be able to see the ones sent to me.

## What it does

- Hides Shorts shelves on the home page, search results, and channel pages.
- Hides Shorts tab on the sidebar(collapsed and expanded) and on channel pages.
- Redirects Shorts links to the normal video page rather than the scrolling feed.

## Install

1. Download or clone this repo
2. Open chrome://extensions (or edge://extensions) and turn on Developer mode
3. Click "Load unpacked" and select the project folder
4. Open/Refresh YouTube

## Limitations

- Shorts still show up in your watch history, saved Shorts, liked videos, and other areas under your "you" tab. However, they are played in the default video player rather than the Shorts feed.

- Some of the matching uses the English title "Shorts" so it only works when YouTube language is set to English.

- YouTube frequently changes its page structure, so hiding rules may stop working and need to be updated.

- I have tested the places listed above, and there may be spots I haven't found yet.