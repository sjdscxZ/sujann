#!/usr/bin/env bash
# gen-cert.sh — Generate a self-signed TLS certificate for the local SEPIA server.
# Only needed once. Re-run if the cert expires (365 days).
set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

# Detect local IP for the SAN so Android Chrome trusts the cert
LOCAL_IP=$(ip route get 1 2>/dev/null | awk '{print $7; exit}' || hostname -I | awk '{print $1}')

echo "Generating certificate for IP: ${LOCAL_IP:-unknown} ..."

SAN="IP:127.0.0.1"
if [ -n "$LOCAL_IP" ]; then
  SAN="$SAN,IP:$LOCAL_IP"
fi

openssl req -x509 -newkey rsa:2048 \
  -keyout cert.key \
  -out cert.pem \
  -days 365 \
  -nodes \
  -subj "/CN=sepia-local" \
  -addext "subjectAltName=${SAN}"

echo ""
echo "Done. cert.pem and cert.key are ready."
echo "Run 'bash start-mobile.sh' to start the server."
