#!/usr/bin/env bash
# start-mobile.sh — Start the SEPIA app server so your phone can access it
set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

if [ ! -d "sepia-html-client-app/www" ]; then
  echo "Cloning SEPIA HTML client app..."
  git clone --depth=1 https://github.com/SEPIA-Framework/sepia-html-client-app.git
fi

if [ ! -f "cert.pem" ] || [ ! -f "cert.key" ]; then
  echo "No TLS cert found — generating one..."
  bash gen-cert.sh
fi

echo "Starting HTTPS server..."
node server.js
