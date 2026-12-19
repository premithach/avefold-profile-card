import { $ } from "../shared/dom.js";
import { routes, names, score, best, solved, correctAt } from "./state.js";
import { setAuroraUnlocked, hasAuroraFavorite } from "../sky/studio.js";
import { updateBest } from "./state.js";
export const badges = [...document.querySelectorAll("li button")];
let earned = solved.size === 12 || hasAuroraFavorite();
try {
  earned ||= localStorage.getItem("aurora-earned") === "yes";
} catch {}
export function updateTrail() {
  const total = score();
  updateBest();
  document
    .querySelectorAll(".score")
    .forEach((el) => (el.textContent = "Score " + total + "/120"));
  document
    .querySelectorAll(".best")
    .forEach((el) => (el.textContent = "Best " + best));

  const points = $("#points");
  points.replaceChildren();
  for (let i = 0; i < 12; i++) {
    const dot = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "circle",
    );
    dot.setAttribute("cx", 7 + 101 * Math.floor(i / 4) + 24 * (i % 4));
    dot.setAttribute("cy", 37 - 10 * (i % 4));
    dot.setAttribute("r", i % 4 === 3 ? 6 : 4.5);
    dot.setAttribute(
      "fill",
      solved.has(i)
        ? correctAt(i)
          ? "var(--accent)"
          : "#ec9369"
        : "var(--card)",
    );
    dot.setAttribute(
      "stroke",
      solved.has(i) ? "var(--accent)" : "var(--muted)",
    );
    points.append(dot);
  }
  badges.forEach((b, i) => {
    const count = routes[i].filter((_, j) => solved.has(i * 4 + j)).length;
    b.classList.toggle("solved", count === 4);
    b.setAttribute("aria-label", names[i] + ", " + count + " of 4 completed");
  });
  const done = solved.size === 12;
  $("#progress").textContent = done
    ? "All three summits reached!"
    : solved.size
      ? "Summit trail · " + solved.size + " / 12 completed"
      : "Pick a skill to start the summit trail";
  $("#goal").hidden = done;
  $("#goal").style.display = done ? "none" : "flex";
  $("#reward").hidden = !done;
  $("#showReport").hidden = !done;
  $("#again").hidden = !done;
  if (done) {
    earned = true;
    try {
      localStorage.setItem("aurora-earned", "yes");
    } catch {}
  }
  setAuroraUnlocked(earned);
  if (earned)
    $("#goal").textContent = "Aurora unlocked · Reach all three summits again";
}
