#!/usr/bin/env node
// Local server to serve SEPIA HTML client app over your network
// Runs HTTPS (required for microphone/voice on mobile) + HTTP redirect
//
// Access from your phone at: https://<your-local-ip>:8443
// Accept the self-signed cert warning once, then voice features will work.

const https = require('https');
const http  = require('http');
const fs    = require('fs');
const path  = require('path');
const os    = require('os');

const HTTPS_PORT = process.env.PORT      || 8443;
const HTTP_PORT  = process.env.HTTP_PORT || 8080;
const WWW_DIR    = path.join(__dirname, 'sepia-html-client-app', 'www');
const CERT_KEY   = path.join(__dirname, 'cert.key');
const CERT_PEM   = path.join(__dirname, 'cert.pem');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'application/javascript',
  '.css':  'text/css',
  '.json': 'application/json',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif':  'image/gif',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon',
  '.wav':  'audio/wav',
  '.mp3':  'audio/mpeg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf':  'font/ttf',
  '.webmanifest': 'application/manifest+json',
};

function getLocalIPs() {
  const interfaces = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        ips.push({ name, address: iface.address });
      }
    }
  }
  return ips;
}

function handleRequest(req, res) {
  let urlPath = req.url.split('?')[0];
  if (urlPath === '/') urlPath = '/index.html';

  const filePath = path.join(WWW_DIR, urlPath);

  // Prevent directory traversal
  if (!filePath.startsWith(WWW_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found: ' + urlPath);
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Server Error');
      }
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache',
    });
    res.end(data);
  });
}

// HTTPS server (required for microphone on mobile)
let tlsOptions;
try {
  tlsOptions = {
    key:  fs.readFileSync(CERT_KEY),
    cert: fs.readFileSync(CERT_PEM),
  };
} catch (e) {
  console.error('TLS cert not found. Run: bash gen-cert.sh');
  process.exit(1);
}

const httpsServer = https.createServer(tlsOptions, handleRequest);
httpsServer.listen(HTTPS_PORT, '0.0.0.0', () => {
  const localIPs = getLocalIPs();
  console.log('\n=== SEPIA Mobile Server ===\n');
  console.log(`Serving: ${WWW_DIR}`);
  console.log(`\nAccess on THIS device: https://localhost:${HTTPS_PORT}`);
  if (localIPs.length > 0) {
    console.log('\nAccess from your PHONE (same WiFi):');
    for (const { name, address } of localIPs) {
      console.log(`  ${name}:  https://${address}:${HTTPS_PORT}`);
    }
  }
  console.log('\n[!] First visit: your browser will warn about the self-signed cert.');
  console.log('    On Android Chrome: tap "Advanced" -> "Proceed to site"');
  console.log('    On iOS Safari:     tap "Show Details" -> "visit this website"\n');
  console.log('Press Ctrl+C to stop.\n');
});

// HTTP server redirects to HTTPS so plain http:// links still work
const httpServer = http.createServer((req, res) => {
  const host = (req.headers.host || '').replace(/:\d+$/, '');
  res.writeHead(301, { Location: `https://${host}:${HTTPS_PORT}${req.url}` });
  res.end();
});
httpServer.listen(HTTP_PORT, '0.0.0.0');
