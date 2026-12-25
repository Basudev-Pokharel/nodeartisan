#!/usr/bin/env node
import path from 'node:path';
import { Command } from 'commander';
import { listReactRoutes } from './adapters/react-router.js';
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
program.parse();
