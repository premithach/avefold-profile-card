import { $ } from "../shared/dom.js";
export function switchPanel(panel) {
  document.querySelectorAll("#lab nav button").forEach((b) => {
    const id = b.getAttribute("aria-controls");
    b.setAttribute("aria-pressed", id === panel);
    document.getElementById(id).hidden = id !== panel;
  });
}
function expandLab(open) {
  $("#lab").hidden = !open;
  $("#labToggle").setAttribute("aria-expanded", open);
  if (open) $("#lab").scrollIntoView({ block: "nearest" });
}
$("#labToggle").onclick = () => expandLab($("#lab").hidden);
document
  .querySelectorAll("#lab nav button")
  .forEach(
    (b) => (b.onclick = () => switchPanel(b.getAttribute("aria-controls"))),
  );
$("#applyStyle").onclick = () => {
  expandLab(false);
  $("#labToggle").focus();
  $("main").scrollIntoView({ block: "start" });
};
