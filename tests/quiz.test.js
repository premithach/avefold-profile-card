import test from "node:test";
import assert from "node:assert/strict";
import { period } from "../src/sky/period.js";
import { questions } from "../src/quiz/questions.js";
const memory = new Map();
Object.defineProperty(globalThis, "localStorage", {
  value: {
    getItem: (key) => memory.get(key) ?? null,
    setItem: (key, value) => memory.set(key, String(value)),
  },
});
const game = await import("../src/quiz/state.js");
test("Sky changes at local hour boundaries", () => {
  assert.deepEqual([5, 6, 8, 17, 19].map(period), [
    "Night",
    "Sunrise",
    "Daylight",
    "Sunset",
    "Night",
  ]);
});
test("All 12 questions have a unique prompt and a valid answer", () => {
  assert.equal(new Set(questions.flat().map((q) => q.prompt)).size, 12);
  for (const skill of questions) {
    assert.equal(skill.length, 4);
    for (const q of skill) {
      assert.equal(new Set(q.options).size, 3);
      assert.ok(q.options[q.correct]);
    }
  }
});
test("Answers lock, timeouts score zero, and replay preserves the best", async () => {
  game.recordAnswer(0, game.routes[0][0].correct);
  assert.equal(game.recordAnswer(0, -1), false);
  game.recordAnswer(1, -1);
  assert.equal(game.score(), 10);
  const saved = await import("../src/quiz/state.js?reload");
  assert.equal(saved.score(), 10);
  assert.equal(saved.round.answers[1], -1);
  game.resetRound();
  assert.equal(game.score(), 0);
  assert.equal(game.best, 10);
});
test("Shuffles preserve correct answers and restore the same order", async () => {
  const previous = game.routes.flat();
  game.resetRound();
  game.routes.flat().forEach((q, i) => {
    const source = questions.flat().find((p) => p.prompt === q.prompt);
    assert.equal(source.options[source.correct], q.options[q.correct]);
    assert.notDeepEqual(
      q.options,
      previous.find((p) => p.prompt === q.prompt).options,
    );
    game.recordAnswer(i, q.correct);
  });
  const saved = await import("../src/quiz/state.js?shuffle");
  assert.deepEqual(saved.routes, game.routes);
  assert.equal(saved.score(), 120);
});

import { secondsLeft } from "../src/quiz/timer.js";
test("Countdown rounds up and never becomes negative", () => {
  assert.deepEqual(
    [0, 24999, 25000, 29999, 30000, 31000].map((now) =>
      secondsLeft(30000, now),
    ),
    [30, 6, 5, 1, 0, 0],
  );
});
