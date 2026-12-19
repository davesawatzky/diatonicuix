#!/bin/bash

root_dir=$(cd "$(dirname "$0")/.." && pwd) || exit 1

link_local() {
    local paths=() package
    for package in "$@"; do
        paths+=("$root_dir/packages/$package")
    done
    pnpm link "${paths[@]}"
}

case $1 in
    ng)
        cd submodules/primeng && pnpm run setup && \
        cd apps/showcase && link_local styled styles themes utils motion && \
        cd ../../packages/themes && link_local themes styles && \
        cd ../primeng && link_local styled styles themes utils motion
        ;;
    vue)
        cd submodules/primevue && pnpm run setup && \
        cd apps/showcase && link_local themes styles && \
        cd ../../packages/core && link_local styled utils && \
        cd ../themes && link_local themes styles && \
        cd ../primevue && link_local styled styles themes utils && \
        cd ../forms && link_local forms utils
        ;;
    react)
        cd submodules/primereact && pnpm run setup && \
        cd apps/showcase && link_local styled styles themes motion && \
        cd ../../packages/core && link_local styled utils && \
        cd ../headless && link_local styled utils && \
        cd ../hooks && link_local utils && \
        cd ../primereact && link_local styled styles utils motion && \
        cd ../styles && link_local styled styles utils && \
        cd ../types && link_local styled
        ;;
    *)
        echo "Usage: $0 {ng|vue|react}"
        exit 1
        ;;
esac
