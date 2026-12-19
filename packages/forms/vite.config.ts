import { defineConfig } from 'vite-plus';
import { browserPack, libraryPack, sourceEntries } from '../../scripts/pack';

const entry = sourceEntries();
const schemaLibraries = ['joi', 'superstruct', 'valibot', 'yup', 'zod'];

export default defineConfig({
    pack: [
        { ...libraryPack, entry, deps: { neverBundle: [...libraryPack.deps.neverBundle, ...schemaLibraries] } },
        ...Object.entries(entry)
            .filter(([name]) => name.startsWith('resolvers/'))
            .map(([name, path]) => {
                const resolver = name.split('/')[1];
                const globalName = `DiatonicUIX.Forms.${resolver[0].toUpperCase()}${resolver.slice(1)}`;

                return {
                    ...browserPack({ [resolver]: path }, 'umd/resolvers', globalName, { valibot: 'valibot' }),
                    deps: { alwaysBundle: [/^@diatonicuix\//], neverBundle: schemaLibraries }
                };
            })
    ]
});
