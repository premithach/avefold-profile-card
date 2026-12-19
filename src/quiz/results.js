import { $ } from "../shared/dom.js";
import {
  routes,
  names,
  round,
  score,
  best,
  solved,
  correctAt,
} from "./state.js";
import { startPractice } from "./practice.js";
import { clearConfetti } from "./effects.js";
import { reward } from "../sky/studio.js";
export function showResults() {
  if (solved.size !== 12) return;
  const modal = $("#quiz");

  modal.classList.add("finished", "results");
  modal.classList.remove("reviewing");
  $("#topic").textContent = "Final results";
  $("#result").textContent = score() + " / 120 · Aurora unlocked!";
  $("#report").hidden = $("#replay").hidden = false;
  $("#reviewPanel").hidden = $("#leave").hidden = true;
  const body = $("#summaryCard tbody"),
    foot = $("#summaryCard tfoot");
  body.replaceChildren();
  foot.replaceChildren();
  function addRow(target, label, ids) {
    const correct = ids.filter(correctAt).length;
    const expired = ids.filter((i) => round.answers[i] === -1).length;
    const row = target.insertRow();
    const title = document.createElement("th");
    title.scope = "row";
    title.textContent = label;
    row.append(title);
    for (const v of [
      correct * 10 + "/" + ids.length * 10,
      correct,
      ids.length - correct - expired,
      expired,
    ])
      row.insertCell().textContent = v;
  }
  names.forEach((name, i) =>
    addRow(
      body,
      name,
      [0, 1, 2, 3].map((n) => i * 4 + n),
    ),
  );
  addRow(foot, "Total", [...solved]);
  $("#recordLine").textContent = "Personal best · " + best + " / 120";
  if (!modal.open) modal.showModal();
  $("#reviewAll").focus({ preventScroll: true });
  modal.scrollTop = 0;
}
$("#showReport").onclick =
  $("#returnResults").onclick =
  $("#backBottom").onclick =
    showResults;
$("#prize").onclick = reward;
$("#reviewAll").onclick = () => {
  clearConfetti();
  $("#quiz").classList.add("reviewing");
  $("#topic").textContent = "Answer review";
  $("#reviewPanel").hidden = false;
  const missed = routes
    .flat()
    .map((_, i) => i)
    .filter((i) => !correctAt(i));
  document.querySelectorAll(".retry").forEach((b) => {
    b.hidden = !missed.length;
    b.textContent =
      "Retry " +
      missed.length +
      " missed question" +
      (missed.length === 1 ? "" : "s");
    b.onclick = () => startPractice(missed);
  });
  const list = $("#reviewList");
  list.replaceChildren();
  routes.forEach((group, skill) =>
    group.forEach((q, j) => {
      const i = skill * 4 + j,
        pick = round.answers[i],
        correct = correctAt(i);
      const item = document.createElement("article");
      function line(tag, text) {
        const el = document.createElement(tag);
        el.textContent = text;
        item.append(el);
      }
      if (!correct) item.className = "incorrect";
      line(
        "strong",
        names[skill] +
          " · " +
          (j + 1) +
          "/4 · " +
          (correct
            ? "Correct · +10"
            : pick === -1
              ? "Timed out · 0"
              : "Wrong · 0"),
      );
      line("p", q.prompt);
      line("pre", q.code);
      line(
        "p",
        "Your answer: " + (pick === -1 ? "No answer" : q.options[pick]),
      );
      if (!correct) line("p", "Correct answer: " + q.options[q.correct]);
      line("p", q.why);
      list.append(item);
    }),
  );
  $("#returnResults").focus();
  $("#quiz").scrollTop = 0;
};
