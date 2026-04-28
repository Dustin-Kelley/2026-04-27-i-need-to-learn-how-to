This folder holds release notes that drive semantic versioning with Changesets.

Example flow:

1. Change the SDK.
2. Run `npm run changeset`.
3. Choose `patch`, `minor`, or `major`.
4. Commit the generated markdown file.
5. Run `npm run version-packages` when you are ready to cut a release.
