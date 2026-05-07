# Lesson 2: Storybook Workflow

## Goal

Use Storybook as a development harness for SDK components.

## Study

Read:

- `.storybook/main.ts`
- `.storybook/preview.ts`
- `packages/react-widget-sdk/src/stories/LaunchButton.stories.tsx`
- `packages/react-widget-sdk/src/stories/StatusBadge.stories.tsx`

## Why Storybook matters for SDK work  

- it lets you develop components without booting the consumer app
- it captures edge cases as named stories
- it becomes lightweight visual documentation for consumers

## Exercise

1. Add a `loading` prop to `LaunchButton`.
2. Create a Storybook story that demonstrates the disabled/loading state.
3. Make sure the button text or appearance communicates loading clearly.

## Commands

```bash
npm run storybook
```

## Reflection

Which scenarios belong in Storybook stories even if they are also covered by tests?
