# Lesson 1: SDK Anatomy

## Goal

Understand what makes a React SDK package consumable by another app.

## Study

Read these files first:

- `packages/react-widget-sdk/package.json`
- `packages/react-widget-sdk/src/index.ts`
- `apps/playground/src/App.tsx`

## Key concepts

- `peerDependencies` declare which React versions the consumer must provide.
- `exports` controls the public API surface of the package.
- `files` ensures only `dist` is published.
- `sideEffects` protects CSS imports from being removed accidentally.

## Exercise

1. Add a new component called `HelpText`.
2. Export it from `src/index.ts`.
3. Render it in the playground app.
4. Build the SDK and verify the type declarations are generated.

## Commands

```bash
npm run build
npm run dev
```

## Reflection

If a component exists in `src` but is not re-exported from `index.ts`, does your consumer app get access to it?
