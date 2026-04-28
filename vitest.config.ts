import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"]
  },
  resolve: {
    alias: {
      "@acme/react-widget-sdk": path.resolve(
        __dirname,
        "packages/react-widget-sdk/src/index.ts"
      )
    }
  }
});
