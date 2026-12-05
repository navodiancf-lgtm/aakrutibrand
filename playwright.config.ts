import { defineConfig, devices } from "@playwright/test";

// E2E_URL=https://aakruti-branding.vercel.app npm run e2e   -> test the live site
// npm run e2e                                                -> test the local static build in ./out
const external = process.env.E2E_URL;
const local = "http://127.0.0.1:4321/";

export default defineConfig({
  testDir: "e2e",
  timeout: 120_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: 3,
  reporter: [["list"]],
  use: {
    baseURL: external ?? local,
    trace: "off",
    ...devices["Desktop Chrome"],
    viewport: { width: 1440, height: 900 },
  },
  webServer: external
    ? undefined
    : { command: "python3 -m http.server 4321 --bind 127.0.0.1 --directory out", url: local, reuseExistingServer: true, stdout: "ignore", stderr: "ignore" },
});
