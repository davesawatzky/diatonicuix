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
        cd "$root_dir/submodules/diatonicng" && pnpm run setup && \
        cd apps/showcase && link_local styled styles themes utils motion && \
        cd ../../packages/themes && link_local themes styles && \
        cd ../diatonicng && link_local styled styles themes utils motion
        ;;
    vue)
        cd "$root_dir/submodules/diatonicvue" && pnpm run setup && \
        cd apps/showcase && link_local themes styles && \
        cd ../../packages/core && link_local styled utils && \
        cd ../themes && link_local themes styles && \
        cd ../diatonicvue && link_local styled styles themes utils && \
        cd ../forms && link_local forms utils
        ;;
    react)
        cd "$root_dir/submodules/diatonicreact" && pnpm run setup && \
        cd apps/showcase && link_local styled styles themes motion && \
        cd ../../packages/core && link_local styled utils && \
        cd ../headless && link_local styled utils && \
        cd ../hooks && link_local utils && \
        cd ../diatonicreact && link_local styled styles utils motion && \
        cd ../styles && link_local styled styles utils && \
        cd ../types && link_local styled
        ;;
    *)
        echo "Usage: $0 {ng|vue|react}"
        exit 1
        ;;
esac
