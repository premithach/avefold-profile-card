import { load, save } from "../shared/storage.js";
import { questions, names } from "./questions.js";
export { names };
export const routes = questions.map((group) => group.slice());

const keys = {
  round: "summit-web-timed-v1",
  best: "summit-web-best",
  order: "summit-web-order",
};
const emptyRound = () => ({ answers: {}, deadlines: {} });
const saved = load(keys.round, null);
let best = Number(load(keys.best, 0)) || 0;
let round = saved?.answers && saved?.deadlines ? saved : emptyRound();
const solved = new Set(Object.keys(round.answers).map(Number));
function persist() {
  save(keys.round, round);
}
function correctAt(i) {
  return round.answers[i] === routes[Math.floor(i / 4)][i % 4].correct;
}
function score() {
  return [...solved].filter(correctAt).length * 10;
}
const original = questions;
let order = original.map((group) =>
  group.map((_, id) => ({ id, answers: [0, 1, 2] })),
);
function applyOrder() {
  order.forEach((group, skill) => {
    routes[skill] = group.map(({ id, answers }) => {
      const src = original[skill][id];
      return {
        ...src,
        options: answers.map((i) => src.options[i]),
        correct: answers.indexOf(src.correct),
      };
    });
  });
}

function isPermutation(values, size) {
  return (
    Array.isArray(values) &&
    values.length === size &&
    new Set(values).size === size &&
    values.every((v) => Number.isInteger(v) && v >= 0 && v < size)
  );
}
function validOrder(groups) {
  return (
    Array.isArray(groups) &&
    groups.length === questions.length &&
    groups.every(
      (group, i) =>
        Array.isArray(group) &&
        isPermutation(
          group.map((item) => item?.id),
          questions[i].length,
        ) &&
        group.every((item) =>
          isPermutation(item.answers, questions[i][item.id].options.length),
        ),
    )
  );
}
const prior = load(keys.order, null);
if (validOrder(prior)) {
  order = prior;
  applyOrder();
}
function shuffle(items) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  if (copy.every((v, i) => v === items[i])) copy.push(copy.shift());
  return copy;
}
function shuffleRound() {
  order = order.map((group) =>
    shuffle(group).map((p) => ({ id: p.id, answers: shuffle(p.answers) })),
  );
  applyOrder();
  save(keys.order, order);
}

export function updateBest() {
  const total = score();
  if (total > best) {
    best = total;
    save(keys.best, best);
  }
}
export function resetRound() {
  solved.clear();
  round = emptyRound();
  persist();
  shuffleRound();
}
export function recordAnswer(i, answer) {
  if (solved.has(i)) return false;
  round.answers[i] = answer;
  delete round.deadlines[i];
  solved.add(i);
  persist();
  updateBest();
  return true;
}
export { round, solved, best, persist, correctAt, score };
