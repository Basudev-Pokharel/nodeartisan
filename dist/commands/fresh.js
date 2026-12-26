import fs from 'node:fs';
import { execSync } from 'node:child_process';
import { styleText } from 'node:util';
export function fresh({ legacyPeerDeps = false } = {}) {
    if (!fs.existsSync('package.json')) {
        console.log('Run this inside your project folder.');
        return;
    }
    for (const dir of ['dist', 'node_modules']) {
        if (!fs.existsSync(dir))
            continue;
        console.log(styleText('red', `Deleting ${dir}...`));
        fs.rmSync(dir, { recursive: true, force: true });
        console.log(styleText('red', `✓ Deleted ${dir}`));
    }
    const manager = fs.existsSync('pnpm-lock.yaml') ? 'pnpm'
        : fs.existsSync('yarn.lock') ? 'yarn'
            : 'npm';
    let command = `${manager} install`;
    if (legacyPeerDeps) {
        if (manager === 'npm')
            command += ' --legacy-peer-deps';
        else
            console.log(`--legacy-peer-deps is npm only, ignored for ${manager}.`);
    }
    console.log(styleText('green', `Installing: ${command}`));
    execSync(command, { stdio: 'inherit' });
    console.log(styleText('green', '✓ Installed. Done!'));
}
