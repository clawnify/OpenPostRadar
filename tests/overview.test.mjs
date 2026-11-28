import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { afterEach, beforeEach, expect, it } from "vitest";
import app from "../src/server/index";

let db;
beforeEach(() => {
  db = new DatabaseSync(":memory:");
  db.exec(readFileSync(new URL("../schema.sql", import.meta.url), "utf8"));
});
afterEach(() => db.close());

async function overview(org = "test") {
  const res = await app.request("/api/overview", { headers: { "X-Clawnify-Org-Id": org } }, {
    STORAGE: { query: async (sql, args) => ({ rows: db.prepare(sql).all(...args) }) },
  });
  expect(res.status).toBe(200);
  return res.json();
}

it.each([
  [1, "job", null, "active"],
  [0, "job", null, "paused"],
  [0, null, null, "paused"],
  [1, null, null, "unset"],
  [1, null, "Create failed", "error"],
  [1, "job", "Update failed", "error"],
])("derives setup from enabled=%i, schedule=%s, error=%s", async (enabled, id, error, expected) => {
  db.prepare("INSERT INTO run_schedule (org_id, server_id, enabled, schedule_id, error, updated_at) VALUES ('test', 'agent', ?, ?, ?, CURRENT_TIMESTAMP)")
    .run(enabled, id, error);
  expect(await overview()).toMatchObject({ schedule_state: expected, last_run_at: null });
  expect(await overview("other")).toMatchObject({ schedule_state: "unset" });
});
