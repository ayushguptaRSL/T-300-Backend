#!/bin/sh
set -eu

url="http://localhost:3000/"

echo "First five requests (backend ports should alternate):"
for request in 1 2 3 4 5; do
  curl -sS -w '\nHTTP %{http_code}\n' "$url"
done

echo "Sixth request (should return HTTP 429):"
curl -sS -w '\nHTTP %{http_code}\n' "$url"
