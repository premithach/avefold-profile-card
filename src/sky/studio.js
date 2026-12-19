import { $ } from "../shared/dom.js";
import { period } from "./period.js";
import { styleCard } from "../explore/styles.js";
let weather = "Automatic";
try {
  weather = localStorage.getItem("sky-weather") || weather;
} catch {}
let choice;
try {
  choice = localStorage.getItem("premitha-theme");
} catch {}
function paint() {
  document.body.classList.toggle(
    "dark",
    choice ? choice === "dark" : period() === "Night",
  );
}
const studio = $("#heading").closest("dialog"),
  palette = $("#palette"),
  landscape = $(".land");
const palettes = [
  ["#9986ee", "#ffcfb4", "#ad89cd", "#7963b3", "#504286", "#302356"],
  ["#54b8be", "#ffefb6", "#87b9ae", "#398991", "#23616b", "#123c49"],
  ["#ea839b", "#ffdf97", "#ed9580", "#c55c63", "#843e59", "#472748"],
  ["#101237", "#9470c9", "#7459a4", "#4f458a", "#353066", "#191734"],
];
let seed = 1,
  custom = false;

const pattern = $("#pattern");
const charts = [
  [
    [204, 20],
    [245, 15],
    [230, 39],
    [224, 42],
    [218, 45],
    [201, 65],
    [247, 63],
  ],
  [
    [199, 20],
    [215, 23],
    [225, 34],
    [239, 39],
    [247, 57],
    [267, 52],
    [266, 33],
  ],
  [
    [199, 27],
    [214, 54],
    [226, 24],
    [244, 42],
    [257, 13],
  ],
  [
    [211, 17],
    [225, 28],
    [240, 21],
    [258, 49],
    [242, 58],
  ],
];
const lines = [
  "M204 20L218 45 224 42 230 39 245 15M218 45L201 65M230 39L247 63",
  "M199 20L215 23 225 34 239 39 247 57 267 52 266 33 239 39",
  "M199 27L214 54 226 24 244 42 257 13",
  "M211 17L225 28 240 21 258 49 242 58 225 28 211 17 240 21",
];
palettes.push([
  "#041a46",
  "#329c98",
  "#356088",
  "#243a67",
  "#182854",
  "#0b1531",
]);
const nightColors = [
  ["#0d1038", "#8861bf", "#6753a2", "#493985", "#332867", "#191637"],
  ["#021b38", "#288988", "#216073", "#15485f", "#12354a", "#071c31"],
  ["#211436", "#bf6283", "#854373", "#5e305e", "#41244e", "#24162e"],
  ["#030620", "#414894", "#373779", "#29295e", "#1e1c49", "#100e2b"],
];
nightColors.push(palettes[4]);
function render() {
  const dark = document.body.classList.contains("dark");
  const n = pattern.selectedIndex;
  $("#explore").textContent = "✧ " + pattern.value + " ›";
  $("#explore").setAttribute(
    "aria-label",
    pattern.value + " · Show next star pattern",
  );
  $("#status").textContent =
    "1920 × 1080 PNG · Choosing a star pattern switches to night.";

  let state = seed;
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647;
  const phase = choice ? (dark ? "Night" : "Daylight") : period();
  const colors = (dark ? nightColors : palettes)[palette.selectedIndex].slice();
  if (!custom && phase === "Sunrise") colors.splice(0, 2, "#837eda", "#ffde9e");
  if (!custom && phase === "Sunset") colors.splice(0, 2, "#9e599c", "#ff9969");
  const sunY = phase === "Daylight" ? 38 : 65;
  const ridge = (y, amplitude, step) => {
    let d = "M0 " + y;
    for (let x = step; x < 454 + step; x += step)
      d +=
        " L" +
        x +
        " " +
        (y - amplitude * random() + 18 * Math.sin((Math.PI * x) / 454)).toFixed(
          1,
        );
    return d + " V200 H0Z";
  };
  const moon = 303 + random() * 22;
  let stars = "";
  for (let i = 0; i < 85; i++)
    stars +=
      '<circle cx="' +
      random() * 454 +
      '" cy="' +
      (random() * 130 - 55) +
      '" r="' +
      (0.25 + random() * 0.7) +
      '" fill="white" opacity=".75"/>';
  landscape.innerHTML = `
 <defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="${colors[0]}"/><stop offset=".84" stop-color="${colors[1]}"/></linearGradient>
 <path id="pine" d="M0 0l-5 15h2l-5 10h3l-6 12H11L5 25H8L3 15H5Z"/>
 </defs>
 <path fill="url(#sky)" d="M0 -56H454V140H0Z"/>

 ${palette.selectedIndex === 4 ? '<defs><linearGradient id="ribbon" x2="0" y2="1"><stop stop-color="#a787ff" stop-opacity="0"/><stop offset=".7" stop-color="#55ffda" stop-opacity=".65"/><stop offset="1" stop-color="#caff94" stop-opacity="0"/></linearGradient></defs><path fill="url(#ribbon)" d="M0 -55H454V6Q360 -20 265 44T100 42T0 87Z"/><path fill="url(#ribbon)" opacity=".75" d="M0 -49H454V52Q395 16 305 65T116 67T0 100Z"/>' : ""}
 ${
   dark
     ? `
 ${stars}
 <path d="${lines[n]}" fill="none" stroke="#badaff" stroke-width="1.1" opacity=".8"/>
 ${charts[n].map(([x, y]) => '<g class="spark" transform="translate(' + x + " " + y + ')"><circle r="5" fill="#d7edff" opacity=".17"/><path fill="white" d="M0 -5Q0 0 4 0Q0 0 0 5Q0 0 -4 0Q0 0 0 -5"/><circle r="1.6" fill="white"/></g>').join("")}
 <g transform="translate(${moon} 37)" fill="#fff6d6">
 <circle r="43" opacity=".06"/><circle r="33" opacity=".08"/>
 <path class="crescent" d="M-5 -24A25 25 0 1 0 24 7A23 23 0 0 1 -5 -24Z"/>
 </g>`
     : `
 <g fill="#fff1bd"><circle cx="${moon}" cy="${sunY}" r="56" opacity=".15"/><circle cx="${moon}" cy="${sunY}" r="41" opacity=".25"/><circle class="sun" cx="${moon}" cy="${sunY}" r="28"/></g>
 <g class="birds" fill="none" stroke="#483459" stroke-width="1.9" stroke-linecap="round"><path d="M202 34q6 -1 11 5q3 -7 10 -8M228 23q5 0 8 4q3 -5 8 -5M239 47q4 -1 8 3q2 -5 7 -6"/></g>`
 }
 <path fill="${colors[2]}"/ d="${ridge(90, 47, 34)}"/>
 <path fill="${colors[3]}" d="${ridge(106, 39, 46)}"/>
 <path fill="${colors[4]}" d="${ridge(122, 30, 57)}"/>
 <g fill="${colors[5]}"><path d="M0 110Q150 135 222 166Q380 128 454 109V201H0"/><g id="trees"></g></g>`;
  for (let i = 0; i < 52; i++) {
    const tree = document.createElementNS("http://www.w3.org/2000/svg", "use");
    const x = i * 9,
      scale = 0.45 + random() * 0.9;
    tree.setAttribute("href", "#pine");
    tree.setAttribute(
      "transform",
      "translate(" +
        x +
        " " +
        (119 + Math.min(x, 454 - x) * 0.25 - 36 * scale) +
        ") scale(" +
        scale +
        ")",
    );
    document.querySelector("#trees").append(tree);
  }

  const copy = landscape.cloneNode(true);
  copy.setAttribute("viewBox", "0 -55 454 255.375");
  copy.innerHTML = copy.innerHTML
    .replaceAll("sky", "previewSky")
    .replaceAll("ribbon", "previewRibbon")
    .replaceAll("pine", "previewPine")
    .replace('id="trees"', "");
  $("#preview").replaceChildren(copy);
  decorateSky(phase);
}
$("#studio").onclick = () => studio.showModal();
$("#close").onclick = () => studio.close();
palette.onchange = () => {
  custom = true;
  render();
};
$("#shuffle").onclick = () => {
  seed += 7919;
  render();
};
$("#save").onclick = async () => {
  const svg = $("#preview svg").cloneNode(true);
  svg.setAttribute("width", 1920);
  svg.setAttribute("height", 1080);
  const url = URL.createObjectURL(
    new Blob([new XMLSerializer().serializeToString(svg)], {
      type: "image/svg+xml",
    }),
  );
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = 1920;
    canvas.height = 1080;
    canvas.getContext("2d").drawImage(img, 0, 0);
    const link = document.createElement("a");
    link.download = "Mountain-" + seed + ".png";
    link.href = canvas.toDataURL();
    link.click();
    $("#status").textContent = "Download requested · 1920 × 1080 PNG";
  } catch {
    $("#status").textContent =
      "Could not export the image. Please try again in Chrome.";
  } finally {
    URL.revokeObjectURL(url);
  }
};
const toggle = document.querySelector("#theme");
function refresh() {
  paint();
  styleCard();
  if (!custom)
    palette.selectedIndex = document.body.classList.contains("dark") ? 3 : 0;
  render();
  toggle.setAttribute("aria-pressed", document.body.classList.contains("dark"));
}
refresh();

toggle.onclick = () => {
  choice = document.body.classList.contains("dark") ? "light" : "dark";
  refresh();
  try {
    localStorage.setItem("premitha-theme", choice);
  } catch {}
};

$("#explore").onclick = () => {
  pattern.selectedIndex = (pattern.selectedIndex + 1) % charts.length;
  render();
};
pattern.onchange = () => {
  if (!document.body.classList.contains("dark")) toggle.click();
  else render();
};
let favorite;
try {
  favorite = JSON.parse(localStorage.getItem("premitha-scene"));
} catch {}
$("#restore").disabled = !favorite;
$("#favorite").onclick = () => {
  favorite = {
    seed,
    palette: palette.selectedIndex,
    pattern: pattern.selectedIndex,
    theme: document.body.classList.contains("dark") ? "dark" : "light",
  };
  $("#restore").disabled = false;
  try {
    localStorage.setItem("premitha-scene", JSON.stringify(favorite));
    $("#status").textContent =
      "♥ Favorite saved in this browser. Remember again to replace it.";
  } catch {
    $("#status").textContent =
      "Favorite saved until you close or reload the page.";
  }
};
$("#restore").onclick = () => {
  seed = favorite.seed;
  custom = true;
  palette.selectedIndex = favorite.palette;
  pattern.selectedIndex = favorite.pattern;
  choice = favorite.theme;
  refresh();
  try {
    localStorage.setItem("premitha-theme", choice);
  } catch {}
  $("#status").textContent = "Favorite restored.";
};
function decorateSky(phase) {
  const night = phase === "Night",
    now = new Date();
  const condition =
    weather === "Automatic" ? (night ? "Clear" : "Clouds") : weather;
  let art = "";
  if (condition !== "Clear") {
    art +=
      '<g class="clouds" fill="' +
      (night ? "#a6a9eb" : "#ffffff") +
      '" opacity="' +
      (night ? 0.21 : 0.47) +
      '">';
    for (const [x, y, k] of [
      [-20, 39, 1],
      [87, 64, 0.72],
      [352, 14, 0.54],
      [154, 11, 0.38],
    ]) {
      art +=
        '<path transform="translate(' +
        x +
        " " +
        y +
        ") scale(" +
        k +
        ')" d="M0 0Q5 -10 19 -9C28 -36 59 -26 63 -12Q87 -14 94 0Z"/>';
    }
    art += "</g>";
  }
  if (night && condition !== "Rain")
    art +=
      '<g class="meteor"><path d="M385 1L346 20" stroke="#fff" stroke-width="1.2"/><circle cx="346" cy="20" r="1.8" fill="white"/></g>';
  landscape.querySelector("defs + path").insertAdjacentHTML("afterend", art);
  if (condition === "Rain") {
    let drops = "";
    for (let x = 0; x < 480; x += 14) {
      for (let y = -24; y < 166; y += 24)
        drops += "M" + (x - y / 4) + " " + (y + ((x * 13) % 23)) + "l-1.6 6.4";
    }
    landscape.insertAdjacentHTML(
      "beforeend",
      '<path class="rain" fill="none" stroke="#e7f5ff" opacity=".45" d="' +
        drops +
        '"/>',
    );
  }
  const preview = landscape.cloneNode(true);
  preview.innerHTML = preview.innerHTML
    .replaceAll("sky", "sampleSky")
    .replaceAll("pine", "samplePine")
    .replaceAll("ribbon", "sampleRibbon")
    .replace('id="trees"', "");
  $("#skySample").replaceChildren(preview);
  $("#skyMode").value = choice || "auto";
  $("#weather").value = weather;
  $("#timeText").textContent =
    now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) +
    " · " +
    phase +
    " · " +
    condition;
}
$("#skyMode").onchange = (e) => {
  choice = e.target.value === "auto" ? null : e.target.value;
  custom = false;
  try {
    if (choice) localStorage.setItem("premitha-theme", choice);
    else localStorage.removeItem("premitha-theme");
  } catch {}
  refresh();
};
$("#weather").onchange = (e) => {
  weather = e.target.value;
  try {
    localStorage.setItem("sky-weather", weather);
  } catch {}
  render();
};
let lastMinute = Math.floor(Date.now() / 60000);
function updateTime() {
  const minute = Math.floor(Date.now() / 60000);
  if (minute !== lastMinute) {
    lastMinute = minute;
    refresh();
  }
}
setInterval(updateTime, 10000);
document.addEventListener("visibilitychange", updateTime);
export function reward() {
  $("#quiz").close();
  choice = "dark";
  custom = true;
  palette.selectedIndex = 4;
  refresh();
  try {
    localStorage.setItem("premitha-theme", choice);
  } catch {}
  studio.showModal();
  $("#status").textContent =
    "Aurora unlocked! Save your wallpaper or try another skyline.";
}

export function setAuroraUnlocked(unlocked) {
  palette.options[4].disabled = !unlocked;
}
export function hasAuroraFavorite() {
  return favorite?.palette === 4;
}
