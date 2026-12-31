import { defineConfig } from "@playwright/test";
export default defineConfig({
  testMatch: "**/tests/*.spec.ts",
  use: { baseURL: "http://127.0.0.1:3190", colorScheme: "dark" },
  webServer: {
    command: "npm run dev -- --hostname 127.0.0.1 --port 3190",
    env: { OFFLINE: "1", NEXT_PUBLIC_SANITY_PROJECT_ID: "" },
    url: "http://127.0.0.1:3190",
    reuseExistingServer: false,
  },
});
