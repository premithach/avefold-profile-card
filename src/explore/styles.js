import { $ } from "../shared/dom.js";
const styleInputs = [
  ...document.querySelectorAll("#stylePanel input,#stylePanel select"),
];
export function styleCard() {
  const main = $("main"),
    sample = $("#sample");
  const color = [
    ["#6343cc", "#bdaaff"],
    ["#005da9", "#7dccff"],
    ["#087053", "#73e6bc"],
    ["#a22f67", "#ffabce"],
  ][$("#accentPick").selectedIndex][+document.body.classList.contains("dark")];
  const font = [
    '"Segoe UI", Arial, sans-serif',
    "Georgia, serif",
    "Consolas, monospace",
  ][$("#fontPick").selectedIndex];
  const radius = $("#radius").value + "px",
    edge = $("#edge").value + "px",
    blur = +$("#shade").value;
  const shadow = blur
    ? "0 " +
      Math.round(blur * 0.37) +
      "px " +
      blur +
      "px #25125921, 0 2px 5px #25125909"
    : "none";
  main.style.setProperty("--accent", color);
  main.style.setProperty("--edge", edge);
  main.style.borderRadius = radius;
  main.style.boxShadow = shadow;
  $("h1").style.fontFamily = font;
  $("h1").style.overflowWrap = "anywhere";
  sample.style.cssText =
    "border:" +
    edge +
    " solid var(--accent);border-radius:" +
    radius +
    ";box-shadow:" +
    shadow +
    ";font-family:" +
    font;
  $("#cssOut").textContent =
    "main {\n  --accent: " +
    color +
    ";\n  border: " +
    edge +
    " solid var(--accent);\n  border-radius: " +
    radius +
    ";\n  box-shadow: " +
    shadow +
    ";\n}\nh1 { font-family: " +
    font +
    "; }";
}
styleInputs.forEach((el) => (el.oninput = styleCard));
$("#resetStyle").onclick = () => {
  styleInputs.forEach((el) => {
    if (el.tagName === "SELECT") el.selectedIndex = 0;
    else el.value = el.defaultValue;
  });
  styleCard();
};
