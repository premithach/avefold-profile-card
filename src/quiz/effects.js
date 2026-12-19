import { $ } from "../shared/dom.js";
function starBurst() {
  for (let i = 0; i < 16; i++) {
    const star = document.createElement("span");
    star.className = "burst";
    star.setAttribute("aria-hidden", "true");
    star.textContent = "✦";
    $("#medal").append(star);
    const angle = (i * Math.PI) / 8,
      r = i % 2 ? 74 : 100;
    const shift =
      "translate(" +
      Math.cos(angle) * r +
      "px," +
      (Math.sin(angle) * r * 0.7 - 16) +
      "px)";
    star.animate(
      [
        { transform: "translate(-8px,-18px) scale(.2)", opacity: 0 },
        { opacity: 1, offset: 0.35 },
        { transform: shift + " rotate(110deg)", opacity: 0 },
      ],
      { duration: 1150, delay: i * 25, fill: "both", easing: "ease-out" },
    ).onfinish = () => star.remove();
  }
}

export function clearConfetti() {
  document.querySelectorAll(".burst").forEach((piece) => piece.remove());

  document.querySelectorAll(".confetti").forEach((piece) => piece.remove());
}
export function animateCompletion(final) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  $("#medal svg").animate(
    [
      { transform: "scale(.5) rotate(-12deg)" },
      { transform: "scale(1.14)" },
      { transform: "scale(1)" },
    ],
    { duration: 620, easing: "ease-out" },
  );
  if (!final) {
    starBurst();
    return;
  }
  for (let i = 0; i < 70; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti";
    piece.setAttribute("aria-hidden", "true");
    piece.style.background = [
      "#a78bfa",
      "#ffba40",
      "#49d6ba",
      "#f579ab",
      "#689fff",
    ][i % 5];
    piece.style.left = Math.random() * 100 + "vw";
    $("#quiz").append(piece);
    const drift = Math.random() * 150 - 75;
    piece.animate(
      [
        { transform: "translateY(-20px)" },
        {
          transform:
            "translate(" +
            drift +
            "px,105vh) rotate(" +
            (360 + Math.random() * 720) +
            "deg)",
        },
      ],
      {
        duration: 1700 + Math.random() * 1400,
        delay: Math.random() * 650,
        fill: "both",
      },
    ).onfinish = () => piece.remove();
  }
}
$("#quiz").addEventListener("close", () => {
  if (!$("#quiz").open) clearConfetti();
});
