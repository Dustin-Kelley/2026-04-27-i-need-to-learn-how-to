# React SDK + Storybook Course

This course is structured as a practical repo, not just notes. You learn by changing a real package, observing how it builds, and then releasing it like a small product.

## Outcome

By the end, you should be able to:

1. structure a React SDK as a publishable package
2. develop components in isolation with Storybook
3. test package behavior with Vitest and Testing Library
4. version changes with semantic versioning
5. publish a package to npm with confidence

## Lesson order

1. [Lesson 1: SDK anatomy](./docs/lessons/01-sdk-anatomy.md)
2. [Lesson 2: Storybook workflow](./docs/lessons/02-storybook-workflow.md)
3. [Lesson 3: Testing strategy](./docs/lessons/03-testing-strategy.md)
4. [Lesson 4: Versioning and release notes](./docs/lessons/04-versioning-and-release-notes.md)
5. [Lesson 5: Packaging and npm publishing](./docs/lessons/05-packaging-and-publishing.md)
6. [Lesson 6: Suggested capstone](./docs/lessons/06-capstone.md)

## Quick start

```bash
npm install
npm run test
npm run storybook
npm run dev
```

## Working agreement

For each lesson:

1. Read the lesson file.
2. Make the requested code changes yourself.
3. Run the relevant command.
4. Inspect the output in either Storybook, tests, or the playground app.
5. Commit your work with a clear message.

## Recommended release practice

Use this commit sequence as training:

1. `feat: add loading state prop to LaunchButton`
2. `test: cover loading state interaction`
3. `docs: explain peer dependencies`
4. `chore: version packages for release`

## What to study in the code

- `packages/react-widget-sdk/package.json`
- `packages/react-widget-sdk/src/index.ts`
- `packages/react-widget-sdk/src/stories/*.stories.tsx`
- `packages/react-widget-sdk/src/**/*.test.tsx`
- `.changeset/config.json`

## Real-world extension ideas

- add API client utilities next to React components
- introduce CI for tests, Storybook build, and release validation
- publish from GitHub Actions using npm automation tokens
- support both React 18 and React 19 in peer dependencies
