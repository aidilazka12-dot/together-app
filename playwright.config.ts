import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  use: {
    baseURL: "http://localhost:5173",
    launchOptions: { executablePath: process.env.CHROMIUM },
  },
  webServer: [
    { command: "npm run preview:uat", url: "http://localhost:4174" },
    {
      command: "npm run dev",
      url: "http://localhost:5173",
      reuseExistingServer: true,
    },
    { command: "npm run preview", url: "http://localhost:4173" },
  ],
});
