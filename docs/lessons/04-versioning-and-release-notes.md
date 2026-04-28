# Lesson 4: Versioning and Release Notes

## Goal

Practice semantic versioning using Changesets.

## Study

Read:

- `.changeset/config.json`
- `.changeset/README.md`
- `packages/react-widget-sdk/package.json`

## Rules of thumb

- `patch`: bug fix, no API change
- `minor`: backward-compatible new feature
- `major`: breaking API change

## Exercise

1. Pretend your `HelpText` component is a new feature.
2. Run `npm run changeset`.
3. Select a `minor` release.
4. Write release notes that explain the value to consumers.
5. Run `npm run version-packages`.

## Commands

```bash
npm run changeset
npm run version-packages
```

## Reflection

Would renaming `LaunchButton` props be a minor or major change, and why?
