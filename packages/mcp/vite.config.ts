import { defineConfig } from 'vite-plus';
import { libraryPack } from '../../scripts/pack';

export default defineConfig({ pack: { ...libraryPack, platform: 'node', fixedExtension: false } });
