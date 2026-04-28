# React SDK Course Workspace

This repo is a self-contained training workspace for learning how to:

- design a small React SDK
- test SDK UI with Storybook and Vitest
- version releases with semantic versioning and Changesets
- prepare a package for publishing to npm

Start with [COURSE.md](./COURSE.md).

## Workspace layout

- `packages/react-widget-sdk`: the publishable SDK package
- `apps/playground`: a consumer app that uses the SDK locally
- `.storybook`: Storybook config for component exploration
- `.changeset`: release metadata used for versioning
- `docs/lessons`: deeper lesson notes and exercises

## Suggested flow

1. Install dependencies with `npm install`.
2. Run `npm run test`.
3. Run `npm run storybook`.
4. Run `npm run dev`.
5. Read `COURSE.md` and work through the exercises in order.

## Publishing notes

This project uses a placeholder package name, `@acme/react-widget-sdk`.

Before publishing for real:

1. Change the package name to one you own on npm.
2. Update the version and README examples.
3. Run `npm login`.
4. Run `npm publish -w <your-package-name> --access public`.
