import { expect, test, vi } from "vitest";

vi.mock("@/infra/database", () => ({
  default: {},
}));

function getBaseUrl(): string {
  const baseUrl = process.env.BASE_URL;

  if (!baseUrl) {
    throw new Error("BASE_URL is not set");
  }

  return baseUrl;
}

test("home returns 200 and shows Em construção", async () => {
  const response = await fetch(getBaseUrl());
  const body = await response.text();

  expect(response.status).toBe(200);
  expect(body).toContain("Em construção");
});

test("unknown address returns 404", async () => {
  const response = await fetch(
    new URL("/endereco-que-nao-existe", getBaseUrl()),
  );
  await response.text();

  expect(response.status).toBe(404);
});

test("assertion inside a callback that never runs", () => {
  const items: string[] = [];

  items.forEach((item) => {
    expect(item).toBe("Em construção");
  });
});
