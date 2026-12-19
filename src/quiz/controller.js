import { routes, names, round, score, solved, correctAt } from "./state.js";

import { $, reduceMotion } from "../shared/dom.js";
import { reward } from "../sky/studio.js";
import { badges, updateTrail } from "./trail.js";
import { clearConfetti, animateCompletion } from "./effects.js";
import { showResults } from "./results.js";
import { resetRound, recordAnswer, persist } from "./state.js";
import { QUESTION_MS, secondsLeft, createTicker } from "./timer.js";
const ticker = createTicker(tick);
let current = -1;
$("#leave").onclick = () => $("#quiz").close();
function celebrate(skill, final) {
  const points =
    routes[skill].filter((_, j) => correctAt(skill * 4 + j)).length * 10;
  $("#result").textContent = final
    ? score() + " / 120 · Aurora unlocked!"
    : names[skill] + " · " + points + " / 40 points";
  $("#leave").hidden = final;

  $("#quiz").classList.add("finished");
  $("#topic").textContent = final ? "All summits reached!" : "Skill complete!";
  $("#replay").hidden = !final;
  if (final) {
    current = -1;
    showResults();
  } else $("#next").focus();
  $("#quiz").scrollTop = 0;
  animateCompletion(final);
}
function playAgain() {
  clearConfetti();
  resetRound();

  updateTrail();
  openPuzzle(0);
}
$("#again").onclick = $("#replay").onclick = playAgain;
$("#reward").onclick = reward;
updateTrail();
function markSteps(skill) {
  [...$("#steps").children].forEach((b, j) => {
    const id = skill * 4 + j;
    b.textContent =
      j + 1 + (solved.has(id) ? (correctAt(id) ? " ✓" : " ×") : "");
  });
}
function showClock(i) {
  const left = secondsLeft(round.deadlines[i]);
  const clock = $("#clock");
  clock.textContent = solved.has(i)
    ? round.answers[i] === -1
      ? "0s"
      : "Locked"
    : left + "s";
  clock.classList.toggle("urgent", !solved.has(i) && left <= 5);
}
function record(i, answer) {
  if (recordAnswer(i, answer)) updateTrail();
}
function review(index, fresh) {
  const skill = Math.floor(index / 4),
    puzzle = routes[skill][index % 4];
  const picked = round.answers[index],
    right = correctAt(index);
  const buttons = [...$("#answers").children];
  buttons.forEach((button, j) => {
    button.disabled = true;
    button.setAttribute("aria-pressed", j === picked);
    button.classList.toggle("hit", j === puzzle.correct);
    button.classList.toggle("miss", j === picked && !right);
  });
  markSteps(skill);
  showClock(index);
  $("#feedback").textContent =
    (right
      ? "Correct! +10. "
      : (picked === -1 ? "Time’s up. " : "Incorrect. ") +
        "0 points. Answer: " +
        puzzle.options[puzzle.correct] +
        ". ") + puzzle.why;
  const remaining = [1, 2, 3]
    .map((n) => skill * 4 + ((index + n) % 4))
    .find((i) => !solved.has(i));
  const final = solved.size === 12;
  let next = remaining;
  if (next === undefined && !final) {
    next = (skill * 4 + 4) % 12;
    while (solved.has(next)) next = (next + 1) % 12;
  }
  const advance = $("#next");
  advance.hidden = false;
  advance.textContent = final
    ? "View results"
    : remaining === undefined
      ? "Next puzzle · " + names[Math.floor(next / 4)]
      : "Next question";
  advance.onclick = final ? showResults : () => openPuzzle(next);
  if (!fresh) return;
  if (!right && !reduceMotion.matches) {
    (buttons[picked] || $("#feedback")).animate(
      [0, -5, 5, -4, 3, 0].map((x) => ({
        transform: "translateX(" + x + "px)",
      })),
      { duration: 340 },
    );
  }
  if (remaining === undefined) {
    celebrate(skill, final);
  } else {
    advance.focus({ preventScroll: true });
    advance.scrollIntoView({ block: "nearest" });
  }
}
function tick() {
  if (!Object.keys(round.deadlines).length) {
    ticker.stop();
    return;
  }
  let changed = false;
  for (const key of Object.keys(round.deadlines)) {
    const i = Number(key);
    if (Date.now() >= round.deadlines[i]) {
      record(i, -1);
      changed = true;
      if (current === i && $("#quiz").open) review(i, true);
      else if (solved.size === 12 && $("#quiz").open) showResults();
    }
  }
  if (current >= 0 && $("#quiz").open) {
    if (changed) markSteps(Math.floor(current / 4));
    if (!solved.has(current)) showClock(current);
    else if (changed && !$("#quiz").classList.contains("finished"))
      review(current, false);
  }
}
tick();
if (Object.keys(round.deadlines).length) ticker.start();
$("#quiz").addEventListener("close", () => {
  if (!$("#quiz").open) current = -1;
});
function openPuzzle(index) {
  current = index;
  $("#quiz").classList.remove("finished", "results", "reviewing");
  $("#report").hidden = true;
  $("#replay").hidden = $("#leave").hidden = $("#next").hidden = true;
  clearConfetti();
  const skill = Math.floor(index / 4),
    step = index % 4,
    puzzle = routes[skill][step];
  $("#topic").textContent = names[skill] + " · " + (step + 1) + " / 4";
  $("#steps").replaceChildren(
    ...routes[skill].map((_, j) => {
      const b = document.createElement("button");
      b.setAttribute("aria-current", j === step);
      b.onclick = () => openPuzzle(skill * 4 + j);
      return b;
    }),
  );
  markSteps(skill);
  $("#question").textContent = puzzle.prompt;
  $("#snippet").textContent = puzzle.code;
  $("#feedback").textContent = "";
  $("#answers").replaceChildren(
    ...puzzle.options.map((label, i) => {
      const answer = document.createElement("button");
      answer.textContent = label;
      answer.onclick = () => {
        if (solved.has(index) || current !== index) return;
        record(index, Date.now() >= round.deadlines[index] ? -1 : i);
        review(index, true);
      };
      return answer;
    }),
  );
  if (!$("#quiz").open) $("#quiz").showModal();
  if (solved.has(index)) {
    review(index, false);
    $("#next").focus();
  } else {
    round.deadlines[index] ??= Date.now() + QUESTION_MS;
    persist();
    ticker.start();
    showClock(index);
    $("#answers button").focus();
    tick();
  }
  $("#quiz").scrollTop = 0;
}
badges.forEach(
  (button, index) =>
    (button.onclick = () =>
      openPuzzle(
        index * 4 +
          Math.max(
            0,
            routes[index].findIndex((_, j) => !solved.has(index * 4 + j)),
          ),
      )),
);
$("#dismiss").onclick = () => $("#quiz").close();
