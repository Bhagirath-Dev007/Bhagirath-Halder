import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3131";
export default defineConfig({
  testDir: "tests",
  workers: 1,
  use: { baseURL },
  webServer: {
    command: "npm run start -- --port 3131",
    url: baseURL,
    timeout: 90000,
  },
});
