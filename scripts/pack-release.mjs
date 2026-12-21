import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, globSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const output = join(root, 'dist');
const packages = join(root, 'packages');
const readManifest = (directory) => JSON.parse(readFileSync(join(directory, 'package.json'), 'utf8'));
const { version, repository, license } = readManifest(root);
const name = 'diatonicuix';
const workspaceScope = '@diatonicuix/';
const exports = {};
const dependencies = {};
const staging = mkdtempSync(join(tmpdir(), 'diatonicuix-pack-'));

try {
    cpSync(join(root, 'README.md'), join(staging, 'README.md'));
    cpSync(join(root, 'LICENSE'), join(staging, 'LICENSE'));

    for (const workspace of readdirSync(packages, { withFileTypes: true }).filter((entry) => entry.isDirectory())) {
        const source = join(packages, workspace.name);
        const manifest = readManifest(source);
        const subpath = manifest.name.slice(workspaceScope.length);
        const target = join(staging, subpath);

        mkdirSync(target);
        for (const file of manifest.files) {
            const input = join(source, file);

            if (file !== 'umd' || existsSync(input)) {
                cpSync(input, join(target, file), { recursive: true });
            }
        }

        if (manifest.type) {
            writeFileSync(join(target, 'package.json'), JSON.stringify({ type: manifest.type }));
        }

        for (const [key, conditions] of Object.entries(manifest.exports)) {
            const exportPath = key === '.' ? `./${subpath}` : `./${subpath}/${key.slice(2)}`;

            exports[exportPath] = Object.fromEntries(Object.entries(conditions).map(([condition, file]) => [condition, `./${subpath}/${file.slice(2)}`]));
        }

        for (const [dependency, range] of Object.entries(manifest.dependencies ?? {})) {
            if (!dependency.startsWith(workspaceScope)) {
                if (dependencies[dependency] !== undefined && dependencies[dependency] !== range) {
                    throw new Error(`Conflicting dependency ranges for ${dependency}: ${dependencies[dependency]} and ${range}`);
                }

                dependencies[dependency] = range;
            }
        }
    }

    for (const file of globSync('**/*.{js,mjs,ts,mts}', { cwd: staging, exclude: ['**/umd/**'] })) {
        const path = join(staging, file);
        const content = readFileSync(path, 'utf8');

        if (content.includes(workspaceScope)) {
            const renamed = content.replaceAll(workspaceScope, `${name}/`);

            // Rewritten import paths change column offsets in the original map.
            writeFileSync(path, renamed.replace(/^\/\/# sourceMappingURL=.*\r?\n?/m, ''));
            rmSync(`${path}.map`, { force: true });
        }
    }

    const manifest = { name, version, repository, license, engines: { node: '>=20' }, sideEffects: false, exports, dependencies };

    writeFileSync(join(staging, 'package.json'), `${JSON.stringify(manifest, null, 2)}\n`);
    mkdirSync(output, { recursive: true });
    execFileSync('npm', ['pack', staging, '--pack-destination', output, '--ignore-scripts', '--quiet'], { stdio: 'inherit' });
} finally {
    rmSync(staging, { recursive: true, force: true });
}
