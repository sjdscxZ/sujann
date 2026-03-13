# Running SEPIA on Your Phone

## Quick Start

1. Make sure your phone and this computer are on the **same WiFi network**.
2. Run the server (generates a TLS cert automatically on first run):
   ```bash
   bash start-mobile.sh
   ```
3. The terminal will print URLs like:
   ```
   eth0:  https://192.168.x.x:8443
   ```
4. Open that `https://` URL in your phone's browser.
5. Accept the self-signed certificate warning (one-time step — see below).

---

## Why HTTPS?

SEPIA is a voice assistant. Mobile browsers **block microphone access on plain HTTP**.
The server uses a self-signed TLS certificate so voice input works on your phone.

---

## Accepting the Self-Signed Certificate

### Android (Chrome)
1. Tap **Advanced**
2. Tap **Proceed to `<ip>` (unsafe)**

### iPhone (Safari)
1. Tap **Show Details**
2. Tap **visit this website**
3. Tap **Visit Website** in the confirmation dialog

You only need to do this once per browser.

---

## Installing as a Home Screen App (PWA)

### Android — Chrome
1. Open the HTTPS URL in Chrome.
2. Tap **⋮ → "Add to Home screen"** (or the install banner if it appears).

### iPhone — Safari
1. Open the HTTPS URL in **Safari** (must be Safari).
2. Tap the **Share icon** → **"Add to Home Screen"**.

> iOS only supports PWA install via Safari.

---

## First-Time SEPIA Configuration

After opening the app tap the **gear icon** and set your server URL:

- **Your own SEPIA-Home server:** `http://192.168.x.x:20721`
- **Public demo (limited):** leave the default

Tap **Save → Connect**.

### No SEPIA server yet?
- Online demo: https://sepia-framework.github.io/app/index.html
- Set up SEPIA-Home: https://github.com/SEPIA-Framework/sepia-installation-and-setup

---

## Regenerating the Certificate

The cert is valid for 365 days. To regenerate:
```bash
bash gen-cert.sh
```

---

## Files

| File | Purpose |
|------|---------|
| `server.js` | HTTPS server serving `sepia-html-client-app/www` on port 8443; HTTP on 8080 redirects to HTTPS |
| `start-mobile.sh` | One-command launcher — clones app and generates cert if missing |
| `gen-cert.sh` | Generates `cert.pem` / `cert.key` (self-signed, 365 days) |
| `cert.pem` | TLS certificate (committed, safe to share) |
| `cert.key` | TLS private key (**gitignored**, stays local) |
| `sepia-html-client-app/` | SEPIA HTML client app source |
