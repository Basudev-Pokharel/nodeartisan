# Nodeartisan for React

List the React Router routes in your project in CLI. Inspired by laravel artisan.
More to come later ....🧑‍💻

**Requires Node.js 22.18+ or 24.11+**

```bash
npm i -D @basudev-pokharel/nodeartisan
```
## `route:list`

Lists the React Router routes found in your source code, without running your app.

```bash
npx nodeartisan route:list
```

### Options

| Option | Description |
|---|---|
| `-d, --dir <folder>` | Folder to scan (default: `src`) |

```bash
npx nodeartisan route:list --dir app
```

### Example output

| path | component | file |
|---|---|---|
| `/forget-password` | ForgetPassword | App.tsx |
| `/onboarding` | Onboarding | App.tsx |
| `/{role}/dashboard` | Kdk | App.tsx |

### Supported

- `<Route>` elements
- `createBrowserRouter` and `useRoutes` with inline route objects

### Limitations

- Child routes defined in another file are listed without the parent prefix.
- Routes generated with `.map()` show placeholders only.
- `routes.ts` helpers, TanStack Router and Wouter are not supported.
- Objects that look like routes, such as some menu configs, may appear in the list.

## `cache:clear`

Removes build tool caches from your project.

```bash
npx nodeartisan cache:clear
npx nodeartisan cache:clear --dry-run   # show what would be removed
```

It clears the Vite, `node_modules/.cache`, Next.js, Parcel, Turbo and ESLint caches, if present. It doesn't clear your browser cache.

## `fresh`

Deletes `dist` and `node_modules`, then reinstalls your packages.

```bash
npx nodeartisan fresh
```

### Options

| Option | Description |
|---|---|
| `--legacy-peer-deps` | Ignores peer dependency conflicts (npm only) |

```bash
npx nodeartisan fresh --legacy-peer-deps
```

### How it works

1. Deletes `dist/` and `node_modules/` if they exist.
2. Picks your package manager from the lock file: pnpm, Yarn, or npm by default.
3. Runs the install.

Your lock file is **not** deleted.

### Before you run it

- Run it from your project's root folder.
- Stop your dev server.
- Don't keep anything of your own in `dist/` or `node_modules/`, because it will be removed.

If you installed `nodeartisan` in the project, it's removed along with `node_modules` and comes back with the reinstall, as long as it's listed in `package.json`.

## Checkout in Github
```
https://www.npmjs.com/package/@basudev-pokharel/nodeartisan
```

## NPM
```
https://www.npmjs.com/package/@basudev-pokharel/nodeartisan
```