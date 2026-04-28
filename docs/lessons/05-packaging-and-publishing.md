# Lesson 5: Packaging and npm Publishing

## Goal

See exactly what gets published and how to ship safely.

## Study

Read:

- `packages/react-widget-sdk/package.json`
- root `README.md`

## Pre-publish checklist

1. Build succeeds.
2. Tests pass.
3. Storybook build passes if your package has UI.
4. `npm pack --dry-run` shows the right files.
5. The package name is available and correct.
6. The README explains installation and usage.

## Exercise

1. Run the dry-run package command.
2. Inspect which files would be published.
3. Add an installation example to the root README or package README.
4. Write the exact `npm publish` command you would use for a public scoped package.

## Commands

```bash
npm run build
npm run release:dry-run
```

## Real publish flow

```bash
npm login
npm publish -w @acme/react-widget-sdk --access public
```

## Reflection

Why is `npm pack --dry-run` useful even when tests are already passing?
