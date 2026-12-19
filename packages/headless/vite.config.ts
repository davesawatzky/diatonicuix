import { defineConfig } from 'vite-plus';
import { libraryPack, sourceEntries } from '../../scripts/pack';

export default defineConfig({ pack: { ...libraryPack, entry: sourceEntries() } });
