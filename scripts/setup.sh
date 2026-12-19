#!/bin/bash

case $1 in
    ng)
        cd submodules/primeng && pnpm run setup && \
        cd apps/showcase && pnpm link @diatonicuix/styled @diatonicuix/styles @diatonicuix/themes @diatonicuix/utils @diatonicuix/motion --global && \
        cd ../../packages/themes && pnpm link @diatonicuix/themes @diatonicuix/styles --global && \
        cd ../primeng && pnpm link @diatonicuix/styled @diatonicuix/styles @diatonicuix/themes @diatonicuix/utils @diatonicuix/motion --global
        ;;
    vue)
        cd submodules/primevue && pnpm run setup && \
        cd apps/showcase && pnpm link @diatonicuix/themes @diatonicuix/styles --global && \
        cd ../../packages/core && pnpm link @diatonicuix/styled @diatonicuix/utils --global && \
        cd ../themes && pnpm link @diatonicuix/themes @diatonicuix/styles --global && \
        cd ../primevue && pnpm link @diatonicuix/styled @diatonicuix/styles @diatonicuix/themes @diatonicuix/utils --global && \
        cd ../forms && pnpm link @diatonicuix/forms @diatonicuix/utils --global
        ;;
    react)
        cd submodules/primereact && pnpm run setup && \
        cd apps/showcase && pnpm link @diatonicuix/styled @diatonicuix/styles @diatonicuix/themes @diatonicuix/motion --global && \
        cd ../../packages/core && pnpm link @diatonicuix/styled @diatonicuix/utils --global && \
        cd ../headless && pnpm link @diatonicuix/styled @diatonicuix/utils --global && \
        cd ../hooks && pnpm link @diatonicuix/utils --global && \
        cd ../primereact && pnpm link @diatonicuix/styled @diatonicuix/styles @diatonicuix/utils @diatonicuix/motion --global && \
        cd ../styles && pnpm link @diatonicuix/styled @diatonicuix/styles @diatonicuix/utils --global && \
        cd ../types && pnpm link @diatonicuix/styled --global
        ;;
    *)
        echo "Usage: $0 {ng|vue|react}"
        exit 1
        ;;
esac
