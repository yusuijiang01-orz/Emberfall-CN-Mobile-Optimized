#!/usr/bin/env sh
cd "$(dirname "$0")"
echo "Emberfall: http://127.0.0.1:8080/"
python3 -m http.server 8080
