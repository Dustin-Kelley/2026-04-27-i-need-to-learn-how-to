# `@acme/react-widget-sdk`

Dummy React SDK used to practice package authoring, Storybook development, testing, versioning, and npm publishing.

## Install

```bash
npm install @acme/react-widget-sdk
```

## Usage

```tsx
import { LaunchButton, StatusBadge } from "@acme/react-widget-sdk";
import "@acme/react-widget-sdk/styles.css";

export function Example() {
  return (
    <>
      <LaunchButton />
      <StatusBadge status="success" />
    </>
  );
}
```

## Peer dependencies

This package expects the consuming app to provide `react` and `react-dom`.
