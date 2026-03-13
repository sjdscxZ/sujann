# Running SEPIA on Your Phone

## Quick Start

1. Make sure your phone and this computer are on the **same WiFi network**.
2. Run the server:
   ```bash
   bash start-mobile.sh
   ```
3. The terminal will print a URL like:
   ```
   http://192.168.x.x:8080
   ```
4. Open that URL in your phone's browser.

---

## Android

### Option A — Browser (easiest)
1. Open Chrome and navigate to `http://<your-local-ip>:8080`
2. Tap the **⋮ menu → "Add to Home screen"** to install as a PWA.

### Option B — Install the official APK
Download from the [SEPIA releases page](https://github.com/SEPIA-Framework/sepia-installation-and-setup/releases)
and install directly (enable "Install from unknown sources" if prompted).

---

## iPhone / iOS

1. Open **Safari** (must be Safari for PWA install to work).
2. Navigate to `http://<your-local-ip>:8080`
3. Tap the **Share icon → "Add to Home Screen"**.
4. The app will appear on your home screen as a full-screen web app.

> Note: iOS only supports PWA install through Safari — Chrome/Firefox on iOS won't show the "Add to Home Screen" option.

---

## First-Time SEPIA Configuration

After opening the app on your phone you'll need to connect it to a SEPIA server:

1. Tap the **gear icon** (settings) in the app.
2. Under **Custom Server** enter the URL of your SEPIA-Home server, e.g.:
   ```
   http://192.168.x.x:20721
   ```
   Or use the public demo server (limited features).
3. Tap **Save** and then **Connect**.

### No SEPIA server yet?
- Use the online demo: https://sepia-framework.github.io/app/index.html
- Or set up SEPIA-Home: https://github.com/SEPIA-Framework/sepia-installation-and-setup

---

## Changing the Port

```bash
PORT=3000 node server.js
```

---

## Files

| File | Purpose |
|------|---------|
| `server.js` | Node.js HTTP server that serves `sepia-html-client-app/www` |
| `start-mobile.sh` | Helper script — clones the repo if missing, then starts the server |
| `sepia-html-client-app/` | Cloned SEPIA web app source |
