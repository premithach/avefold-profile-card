import { $ } from "../shared/dom.js";
import { routes, names, round, score, best } from "./state.js";
import { QUESTION_MS, secondsLeft } from "./timer.js";
const practice = $("#practice");
let practiceTimer;
practice.addEventListener("close", () => clearInterval(practiceTimer));
$("#exitPractice").onclick = $("#endPractice").onclick = () => practice.close();
export function startPractice(ids) {
  if (!ids.length) return;
  let position = 0,
    hits = 0;
  const next = $("#continue"),
    clock = $("#practiceClock"),
    choices = $("#choices");
  practice.showModal();
  function draw() {
    clearInterval(practiceTimer);
    const id = ids[position],
      skill = Math.floor(id / 4),
      q = routes[skill][id % 4];
    $("#practiceTitle").textContent =
      "Practice · " + (position + 1) + " / " + ids.length;
    $("#practiceSkill").textContent =
      names[skill] + " · " + (round.answers[id] === -1 ? "Timed out" : "Wrong");
    $("#practicePrompt").textContent = q.prompt;
    $("#practiceCode").hidden = false;
    $("#practiceCode").textContent = q.code;
    $("#practiceFeedback").textContent = "";
    next.hidden = true;
    let locked = false;
    const deadline = Date.now() + QUESTION_MS;
    function finish(pick) {
      if (locked || !practice.open) return;
      locked = true;
      clearInterval(practiceTimer);
      if (Date.now() >= deadline) pick = -1;
      const right = pick === q.correct;
      if (right) hits++;
      [...choices.children].forEach((button, i) => {
        button.disabled = true;
        if (i === q.correct) {
          button.className = "hit";
          button.textContent += " ✓";
        } else if (i === pick) {
          button.className = "miss";
          button.textContent += " ×";
        }
      });
      clock.textContent = pick === -1 ? "0s" : "Locked";
      $("#practiceFeedback").textContent =
        (right ? "Correct! " : pick === -1 ? "Time’s up. " : "Incorrect. ") +
        (!right ? "Answer: " + q.options[q.correct] + ". " : "") +
        q.why;
      next.hidden = false;
      next.textContent =
        position + 1 === ids.length
          ? "Finish practice"
          : "Next missed question";
      next.onclick = () => {
        position++;
        if (position < ids.length) draw();
        else summary();
      };
      next.focus();
    }
    choices.replaceChildren(
      ...q.options.map((option, i) => {
        const b = document.createElement("button");
        b.textContent = option;
        b.onclick = () => finish(i);
        return b;
      }),
    );
    function countdown() {
      const left = secondsLeft(deadline);
      clock.textContent = left + "s";
      clock.classList.toggle("urgent", left <= 5);
      if (!left) finish(-1);
    }
    countdown();
    practiceTimer = setInterval(countdown, 200);
    choices.firstElementChild.focus();
    practice.scrollTop = 0;
  }
  function summary() {
    $("#practiceTitle").textContent = "Practice complete";
    $("#practiceSkill").textContent =
      hits + " / " + ids.length + " correct in practice";
    clock.textContent = "";
    clock.classList.remove("urgent");
    $("#practicePrompt").textContent =
      "Original score " + score() + "/120 · Personal best " + best + "/120";
    $("#practiceCode").hidden = true;
    $("#practiceFeedback").textContent = "";
    choices.replaceChildren();
    next.textContent = "Practice the same set again";
    next.onclick = () => {
      position = 0;
      hits = 0;
      draw();
    };
    next.focus();
    practice.scrollTop = 0;
  }
  draw();
}
