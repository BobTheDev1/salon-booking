import assert from "node:assert/strict";
import { test } from "node:test";
import { startApp } from "./test-helpers.ts";

test("Glow & Grace offers two active services and retains the inactive starter services", async (t) => {
  const { owner } = await startApp(t);
  const response = await owner("GET", "/api/services");
  assert.equal(response.status, 200);

  const services: { name: string; duration: number; price: number; active: number }[] =
    response.body.services;
  const active = services
    .filter((service) => service.active)
    .map(({ name, duration, price }) => ({ name, duration, price }));
  assert.deepEqual(active, [
    { name: "Hair Coloring", duration: 90, price: 65 },
    { name: "Haircut", duration: 30, price: 25 },
  ]);
  assert.equal(services.filter((service) => !service.active).length, 6);
});
