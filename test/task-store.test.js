import assert from "node:assert/strict";
import test from "node:test";

import { createTaskStore } from "../src/task-store.js";

test("adds a trimmed task and lists it", () => {
  const store = createTaskStore();
  const task = store.add("  Pipeline ellenőrzése  ");

  assert.equal(task.title, "Pipeline ellenőrzése");
  assert.equal(task.completed, false);
  assert.deepEqual(store.list(), [task]);
});

test("rejects an empty task", () => {
  const store = createTaskStore();

  assert.throws(() => store.add("   "), /nem lehet üres/);
});

test("toggles completion and filters tasks", () => {
  const store = createTaskStore();
  const task = store.add("Deploy teszt");

  store.toggle(task.id);

  assert.equal(store.list("active").length, 0);
  assert.equal(store.list("completed")[0].completed, true);
});

test("removes a task", () => {
  const store = createTaskStore();
  const task = store.add("Ellenőrzés");

  store.remove(task.id);

  assert.equal(store.list().length, 0);
});
