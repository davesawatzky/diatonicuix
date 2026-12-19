import { defineConfig } from 'vite-plus';
import { browserPack, libraryPack, sourceEntries } from '../../scripts/pack';

const entry = sourceEntries('presets');
const presets = Object.entries(entry).filter(([name, path]) => !name.includes('/') && path.startsWith('src/presets/'));

export default defineConfig({
    pack: [
        { ...libraryPack, entry, dts: { entry: 'src/index.ts' }, onSuccess: libraryPack.clean ? undefined : 'pnpm run build:postbuild' },
        ...presets.map(([name, path]) => {
            const globalName = `DiatonicUIX.Themes.${name[0].toUpperCase()}${name.slice(1)}`;

            return browserPack({ [name]: path }, 'umd', globalName);
        }),
        { ...libraryPack, entry: { index: 'tokens.ts' }, outDir: 'tokens' }
    ]
});
