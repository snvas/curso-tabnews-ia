import { expect, test } from "vitest";

function getBaseUrl(): string {
  const baseUrl = process.env.BASE_URL;

  if (!baseUrl) {
    throw new Error("BASE_URL is not set");
  }

  return baseUrl;
}

test("GET /api/v1/status returns current time and database status", async () => {
  const response = await fetch(new URL("/api/v1/status", getBaseUrl()));
  const body = await response.json();

  expect(response.status).toBe(200);

  const updatedAt = new Date(body.updated_at);
  expect(Number.isNaN(updatedAt.getTime())).toBe(false);
  expect(updatedAt.toISOString()).toBe(body.updated_at);
  expect(Math.abs(Date.now() - updatedAt.getTime())).toBeLessThan(10_000);

  const database = body.dependencies.database;
  expect(database.version).toEqual(expect.any(String));
  expect(database.version.length).toBeGreaterThan(0);
  expect(database.max_connections).toEqual(expect.any(Number));
  expect(database.max_connections).toBeGreaterThan(0);
  expect(database.opened_connections).toEqual(expect.any(Number));
  expect(database.opened_connections).toBeGreaterThan(0);
});

test("GET /api/v1/status returns the database version", async () => {
  const response = await fetch(new URL("/api/v1/status", getBaseUrl()));
  await response.json();
});
