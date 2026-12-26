import path from "node:path";
import { expect, it } from "vitest";
import { resolveLibsqlConnection } from "./db-url";

it("preserves absolute migration paths", () => {
  const file = path.resolve("test", "isolation.db");
  expect(resolveLibsqlConnection("file:" + file).url).toBe(
    "file:" + file.split(path.sep).join("/"),
  );
});

it("resolves relative files inside prisma", () => {
  const file = path.resolve("prisma", "local.db");
  expect(resolveLibsqlConnection("file:./local.db").url).toBe(
    "file:" + file.split(path.sep).join("/"),
  );
});
