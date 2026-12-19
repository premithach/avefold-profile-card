import { $ } from "../shared/dom.js";
import { switchPanel } from "./panels.js";
import { score, solved, best } from "../quiz/state.js";
const responses = {
  about: "Premitha Chennupati · Software Engineer based in Bengaluru, India.",
  skills:
    "HTML for structure, CSS for layout and animation, and JavaScript for the quiz, timer and interactive scenery.",
  projects:
    "Summit Trail — 12 timed coding questions with review and practice.\nMountain Studio — generate a landscape and export a full HD wallpaper.",
  contact: "Find me on LinkedIn or GitHub, or save my contact card.",
  help: "Commands: about, skills, projects, contact, score, sky, css, clear. Use ↑ and ↓ for history.",
  score: () =>
    score() +
    " / 120 · Best " +
    best +
    " / 120 · " +
    solved.size +
    " of 12 completed",
};
const historyList = [];
let historyPosition = 0;
function executeCommand(value) {
  const cmd = value.trim().toLowerCase();
  if (!cmd) return;
  historyList.push(cmd);
  historyPosition = historyList.length;
  const logs = $("#logs");
  $("#command").value = "";
  if (cmd === "clear") {
    logs.replaceChildren();
    return;
  }
  if (cmd === "css" || cmd === "sky") {
    switchPanel(cmd === "css" ? "stylePanel" : "skyPanel");
    $("#lab nav [aria-pressed=true]").focus();
    return;
  }
  const row = document.createElement("div"),
    prompt = document.createElement("b");
  prompt.textContent = "› " + cmd;
  const result = Object.hasOwn(responses, cmd)
    ? responses[cmd]
    : "Unknown command. Type help to see the list.";
  row.append(prompt, "\n" + (typeof result === "function" ? result() : result));
  if (cmd === "contact") {
    for (const a of document.querySelectorAll("footer a")) {
      const link = a.cloneNode(false);
      link.removeAttribute("id");
      link.textContent = a.textContent.trim();
      row.append(" ", link);
    }
  }
  logs.append(row);
  logs.scrollTop = logs.scrollHeight;
}
$("#consoleForm").onsubmit = (e) => {
  e.preventDefault();
  executeCommand($("#command").value);
};
$("#command").onkeydown = (e) => {
  if (!["ArrowUp", "ArrowDown"].includes(e.key)) return;
  e.preventDefault();
  historyPosition = Math.max(
    0,
    Math.min(
      historyList.length,
      historyPosition + (e.key === "ArrowUp" ? -1 : 1),
    ),
  );
  e.target.value = historyList[historyPosition] || "";
};
for (const cmd of ["about", "skills", "projects", "contact", "clear"]) {
  const b = document.createElement("button");
  b.textContent = cmd;
  b.onclick = () => executeCommand(cmd);
  $("#commands").append(b);
}
