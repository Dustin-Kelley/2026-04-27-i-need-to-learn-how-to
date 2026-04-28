# Lesson 6: Capstone

## Goal

Take the package from feature work to release candidate without skipping steps.

## Assignment

Build and release a small feature using this exact path:

1. Add a `HelpText` component with its own styles.
2. Add Storybook stories for default and warning variants.
3. Add tests for rendering and variant classes.
4. Use the component in the playground app.
5. Create a changeset with the correct semver bump.
6. Build the package.
7. Run the dry-run publish command.
8. Write release notes in a pull request description.

## Definition of done

- consumers can import the new component from the package root
- stories explain how the component should look
- tests prove the behavior
- the package can be packed without extra junk files
- the release notes tell users what changed

## Optional stretch work

- add package-level README docs under `packages/react-widget-sdk`
- add a GitHub Actions workflow for CI and publishing
- create a second package for shared utilities and learn workspace versioning
