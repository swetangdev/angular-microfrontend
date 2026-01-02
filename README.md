# Micro Frontend Workspace (Shell + Todo)

This monorepo hosts multiple Angular micro frontends composed via **@angular-architects/native-federation** (modern ES module federation without Webpack). It currently contains:

| Name    | Role                 | Port (dev) | Exposes                                     |
| ------- | -------------------- | ---------- | ------------------------------------------- |
| `shell` | Host/Orchestrator    | 4200       | `./TodoService`, `./Models`, `./Interfaces` |
| `todo`  | Remote (feature app) | 4201       | `./Component`                               |

The shell owns shared services and models; the `todo` remote exposes its root component for integration.

---

## 1. Tech Stack

- Angular 20
- Native Federation (`@angular-architects/native-federation` + `@softarc/native-federation-node`)
- TypeScript 5
- RxJS 7
- Karma + Jasmine (unit tests)
- Prettier + ESLint + Stylelint (format & lint)

---

## 2. Running Micro Frontends

Open two terminals (or use background tasks):

```bash
ng serve shell   # starts host on http://localhost:4200/
ng serve todo    # starts remote on http://localhost:4201/
```

The shell fetches remote manifests (`projects/*/public/federation.manifest.json`) and loads exposed modules at runtime.

### Quick Verification

1. Start both serves.
2. Open `http://localhost:4200/` (shell). Ensure remote content (todo component usage) appears where integrated.

---

## 3. Federation Configuration Overview

Each project has a `federation.config.js` consumed by the build.

`shell` exposes reusable domain pieces:

```js
exposes: {
	'./TodoService': 'projects/shell/src/app/services/todo.service.ts',
	'./Models': 'projects/shell/src/app/models/todo.model.ts',
	'./Interfaces': 'projects/shell/src/app/models/todo-service.interface.ts'
}
```

`todo` exposes its root component:

```js
exposes: {
	'./Component': 'projects/todo/src/app/app.ts'
}
```

Shared dependencies use `shareAll({ singleton: true, strictVersion: true })` to avoid version conflicts across MFEs.

---

## 4. Consuming a Remote Module in the Shell

Example (dynamic import pattern):

```ts
// pseudo-code: inside a shell component/service
const { TodoService } = await import("todo/TodoService");
```

Adjust mapping per actual integration method (route-level, component-level, or service injection). For strongly typed imports, ensure TypeScript path mappings or ambient module declarations are added if needed.

---

## 5. Adding a New Micro Frontend

1. Generate new Angular project under `projects/your-app`.
2. Create `federation.config.js` with a unique `name` and `exposes`.
3. Add any shared libs to `shared` section (prefer `shareAll`).
4. Serve it (`ng serve your-app`) and reference its remote modules in `shell`.
5. Update documentation table above.

---

## 6. Build & Production

Build each project individually:

```bash
ng build shell
ng build todo
```

Artifacts land in `dist/projects/<name>/`. Deploy host (`shell`) plus remote bundles & their `federation.manifest.json` files. Manifest must be publicly reachable by the shell at runtime.

Cache headers: enable long-term caching for static chunks; manifest should have shorter cache lifetime if you need hot updates.

---

## 7. Formatting & Linting

Format on save is enabled (VS Code). Manual commands:

```bash
npm run format        # writes
npm run format:check  # verifies
```

ESLint and Stylelint can be added to CI (commands may vary if config files are added later). Ensure Prettier stays last in the formatting chain to avoid conflicts.

---

## 8. Testing

Unit tests (per project):

```bash
ng test shell
ng test todo
```

Add project-specific tests under `projects/<name>/src/app/**/*.spec.ts`.

---

## 9. Project Structure Highlights

```
projects/
	shell/  # host application
		federation.config.js
		src/app/services/     # shared services (e.g., todo.service.ts)
		src/app/models/       # shared models & interfaces
	todo/   # remote application
		federation.config.js
		src/app/              # remote root component & feature code
```

Federation manifests: `projects/*/public/federation.manifest.json`.

---

## 10. Troubleshooting

- Remote not loading: Check manifest URL & console network tab.
- Version mismatch: Ensure shared deps align; relax `strictVersion` if needed.
- Cold start latency: Consider preloading critical remote modules after shell bootstrap.
- Formatting not applied: Verify VS Code extension `esbenp.prettier-vscode` is installed.

---

## 11. Further Reading

- Native Federation Docs: https://github.com/angular-architects/native-federation
- Angular CLI Reference: https://angular.dev/tools/cli
- Module Federation Concepts: https://module-federation.io/

---

## 12. Maintenance Checklist

- Keep dependency versions aligned across MFEs.
- Update README table when adding/removing remotes.
- Review `shared` config after major Angular upgrades.
- Pin critical shared libraries if compatibility issues arise.

---

Happy building micro frontends!
