# 100 Days of Discipline — free installable web app

This is a Progressive Web App (PWA) starter. It works on iPhone Safari after it is hosted at an HTTPS address. It is not a native WidgetKit app; iOS Home Screen widgets are not supported by this PWA.

## Included
- Black, gold, and cream design
- Eight daily habit checkboxes
- 100-day counter (Jan 1–Apr 10, 2027)
- KJV study prompts and daily journal
- $100 weekly grocery spending tracker
- Fitness, meal-prep, and personal-growth notes
- Local persistence in browser storage
- JSON backup and restore
- Offline cache after first successful load

## Publish for free with GitHub Pages
1. Create/sign in to a free GitHub account.
2. Create a new public repository, e.g. `100-days-discipline`.
3. Upload all files in this folder to the repository root (index.html, styles.css, app.js, manifest.webmanifest, sw.js, icon-192.png, icon-512.png).
4. In repository Settings → Pages, set Build and deployment to Deploy from a branch; choose `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish. Your site address will be shown there and will look like `https://YOURUSERNAME.github.io/100-days-discipline/`.

## Install on iPhone
1. Open the published HTTPS URL in Safari on the iPhone (not an in-app browser).
2. Tap Share → Add to Home Screen.
3. Turn on “Open as Web App” if that option appears, then tap Add.
4. Launch it from the new Home Screen icon.

## Data and privacy
Your entries are stored locally in Safari/web-app storage on that iPhone. They are not automatically synced to your other devices. Use Export Backup regularly and keep the JSON file somewhere safe. Clearing website data can erase the local entries. The app does not send journal or spending entries to a server.

## Important limitations
- This is an installable web app, not a native iOS app.
- It does not provide a genuine interactive iPhone Home Screen widget.
- It needs to be hosted on HTTPS for service worker/offline installation features.
