# A.S.FF.TopUp — safe first-stage file split

## Files
- `index.html` — original page markup, with stylesheet and scripts linked externally.
- `css/style.css` — extracted original CSS.
- `js/service-worker-register.js` — original service-worker registration code.
- `js/firebase-analytics.js` — original Firebase Analytics initialization module.
- `js/app.js` — original main application JavaScript, kept intact to preserve shared global scope and behavior.

## Install
1. Make a backup of the current GitHub repository.
2. Upload `index.html`, the `css/` folder, and the `js/` folder, preserving these exact paths.
3. Keep existing `manifest.json`, `sw.js`, images, and any other repository assets. They were not part of the uploaded `index.txt` source and are not replaced here.
4. Open the website and test login, package loading, order submission, wallet, payments, and admin access before replacing the live version.

## Important limitations
This is the first low-risk split: CSS and the inline scripts were moved to separate files without rewriting the application logic. The Admin UI and its logic have **not yet** been separated into an independent `admin.html` page; doing that safely requires a second refactor because the current admin code shares page elements and application state with the main page.

The original source contains hard-coded credentials/API tokens. Moving them into JavaScript files does not make them secret. Rotate exposed Telegram bot tokens and other private keys, and move privileged operations behind a trusted server or secure backend before publishing. Do not put admin passwords or bot tokens in client-side JavaScript.
