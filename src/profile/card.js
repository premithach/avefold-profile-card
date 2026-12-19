import { $, reduceMotion } from "../shared/dom.js";
const card = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  "N:Chennupati;Premitha;;;",
  "FN:Premitha Chennupati",
  "TITLE:Software Engineer",
  "ADR;TYPE=WORK:;;;Bengaluru;;;India",
  "URL:" + document.querySelector("footer a").href,
  "END:VCARD",
  "",
].join("\r\n");
document.querySelector("#contact").href =
  "data:text/vcard;charset=utf-8," + encodeURIComponent(card);
let turning = false;
async function flipCard(back) {
  if (turning) return;
  turning = true;
  const cardView = $("main"),
    sign = back ? 1 : -1;
  const animate =
    !reduceMotion.matches && typeof cardView.animate === "function";
  const pose = (deg) => "perspective(1250px) rotateY(" + deg * sign + "deg)";
  try {
    if (animate)
      await cardView.animate(
        [{ transform: pose(0) }, { transform: pose(90) }],
        { duration: 260, easing: "ease-in" },
      ).finished;
    $("#profileFront").hidden = back;
    $("#career").hidden = !back;
    const focusTo = back ? $("#backProfile") : $("#flip");
    focusTo.focus({ preventScroll: true });
    if (back) cardView.scrollIntoView({ block: "start" });
    else focusTo.scrollIntoView({ block: "nearest" });
    if (animate)
      await cardView.animate(
        [{ transform: pose(-90) }, { transform: pose(0) }],
        { duration: 280, easing: "ease-out" },
      ).finished;
  } finally {
    turning = false;
  }
}
$("#flip").onclick = () => flipCard(true);
$("#backProfile").onclick = () => flipCard(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("#career").hidden) flipCard(false);
});
