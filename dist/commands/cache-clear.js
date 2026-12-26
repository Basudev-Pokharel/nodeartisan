import fs from 'node:fs';
import path from 'node:path';
const targets = [
    'node_modules/.vite', // Vite
    'node_modules/.cache', // Create React App, Babel and others
    '.next/cache', // Next.js
    '.parcel-cache',
    '.turbo',
    '.eslintcache',
];
export function cacheClear(dryRun = false) {
    if (!fs.existsSync('package.json')) {
        console.log('Run this inside your project folder.');
        return;
    }
    const found = targets.filter((t) => fs.existsSync(t));
    if (!found.length)
        console.log('No cache found.');
    for (const t of found) {
        if (!dryRun)
            fs.rmSync(path.resolve(t), { recursive: true, force: true });
        console.log(`${dryRun ? 'Would remove' : 'Removed'}: ${t}`);
    }
}
