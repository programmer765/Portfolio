import { test } from "node:test";
import assert from "node:assert/strict";
import { POST } from "../.next/contact-tests/app/api/contact/route.js";

const valid = { name: "Tester", email: "test@example.org", subject: "Hello", message: "Hi there" };
const send = body => POST(new Request("http://localhost/api/contact", {
  method: "POST", body: JSON.stringify(body),
}));

test("contact validation, configuration, provider responses and quota", async t => {
  process.env.RESEND_API_KEY = "dummy";
  delete process.env.TO_EMAIL;
  assert.equal((await send(valid)).status, 503);
  process.env.TO_EMAIL = "owner@example.org";
  const fetch = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ message: "Rejected" }, { status: 403 }));
  for (const bad of [{ email: "invalid" }, { name: "  " }, { message: "a".repeat(1001) }]) {
    assert.equal((await send({ ...valid, ...bad })).status, 400);
  }
  assert.equal(fetch.mock.callCount(), 0);
  assert.equal((await send(valid)).status, 502);
  fetch.mock.mockImplementation(async () => Response.json({ id: "accepted" }));
  for (let i = 0; i < 9; i++) assert.equal((await send(valid)).status, 200);
  assert.equal((await send(valid)).status, 429);
  assert.equal(fetch.mock.callCount(), 10);
});
