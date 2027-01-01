import { defineConfig } from "vitest/config";

const baseUrl = "http://127.0.0.1:3001";

export default defineConfig({
  test: {
    environment: "node",
    env: {
      BASE_URL: baseUrl,
    },
    expect: {
      requireAssertions: true,
    },
  },
});
