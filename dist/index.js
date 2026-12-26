#!/usr/bin/env node
import path from 'node:path';
import { Command } from 'commander';
import { listReactRoutes } from './adapters/react-router.js';
import { cacheClear } from './commands/cache-clear.js';
import { fresh } from './commands/fresh.js';
const program = new Command().name('nodeartisan').version('0.1.0');
program
    .command('route:list')
    .description('List React Router routes')
    .option('-d, --dir <folder>', 'source folder', 'src')
    .action(({ dir }) => {
    const routes = listReactRoutes(path.resolve(dir));
    if (routes.length)
        console.table(routes);
    else
        console.log('No routes found.');
});
program
    .command('cache:clear')
    .description('Clear build tool caches')
    .option('--dry-run', 'show what would be removed')
    .action(({ dryRun }) => cacheClear(dryRun));
program
    .command('fresh')
    .description('Delete dist and node_modules, then reinstall')
    .option('--legacy-peer-deps', 'ignore peer dependency conflicts (npm)')
    .action(fresh);
program.parse();
