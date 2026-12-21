#!/bin/bash

# This script starts the development servers for DiatonicNG, DiatonicVue, or DiatonicReact
# based on the argument provided. It also starts the Vite+ package watchers.

case "$1" in
    ng) dev_script=dev; port=4200 ;;
    vue) dev_script=hot:dev; port=3000 ;;
    react) dev_script=dev2; port=3001 ;;
    *)
        echo "Usage: $0 {ng|vue|react}" >&2
        exit 1
        ;;
esac

root_dir=$(cd "$(dirname "$0")/.." && pwd) || exit 1
frontend_dir="$root_dir/submodules/diatonic$1"

if [[ ! -f "$frontend_dir/package.json" ]]; then
    echo "Missing framework checkout at $frontend_dir" >&2
    exit 1
fi

# Store background process IDs
pids=()

# Cross-platform URL opener
open_url() {
    url=$1
    if command -v xdg-open > /dev/null; then
        xdg-open "$url" >/dev/null 2>&1
    elif command -v open > /dev/null; then
        open "$url" >/dev/null 2>&1
    elif command -v start > /dev/null; then
        start "" "$url" >/dev/null 2>&1
    else
        echo "Please open this URL manually: $url"
    fi
}

# Clean up all child processes on exit
cleanup() {
    echo -e "\n[!] Shutting down..."
    for pid in "${pids[@]}"; do
        kill "$pid" 2>/dev/null
    done
    wait
    exit 0
}

# Catch SIGINT (Ctrl+C) and SIGTERM signals
trap cleanup SIGINT SIGTERM

# Start the common build watcher
pnpm --dir "$root_dir" run build:dev &
pids+=($!)

sleep 2

pnpm --dir "$frontend_dir" run "$dev_script" &
pids+=($!)
sleep 2
open_url "http://localhost:$port"

# Wait for all background processes to exit
wait
