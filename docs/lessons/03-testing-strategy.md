# Lesson 3: Testing Strategy

## Goal

Learn where unit tests fit relative to Storybook stories.

## Study

Read:

- `vitest.config.ts`
- `vitest.setup.ts`
- `packages/react-widget-sdk/src/components/LaunchButton.test.tsx`
- `packages/react-widget-sdk/src/hooks/useLaunchCounter.test.tsx`

## Testing heuristics

- test behavior, not implementation details
- use Storybook for visual states and interactive documentation
- use Vitest for assertions that should fail fast in CI

## Exercise

1. After adding the `loading` prop in lesson 2, add a test proving clicks do not fire when loading is enabled.
2. Add a test for the `HelpText` component from lesson 1.

## Commands

```bash
npm run test
```

## Reflection

If a Storybook story looks right but your test fails, which signal should block release?
