(() => {
  // src/shared/dom.js
  var $ = (selector) => document.querySelector(selector);
  var reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  // src/profile/card.js
  var card = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "N:Chennupati;Premitha;;;",
    "FN:Premitha Chennupati",
    "TITLE:Software Engineer",
    "ADR;TYPE=WORK:;;;Bengaluru;;;India",
    "URL:" + document.querySelector("footer a").href,
    "END:VCARD",
    ""
  ].join("\r\n");
  document.querySelector("#contact").href = "data:text/vcard;charset=utf-8," + encodeURIComponent(card);
  var turning = false;
  async function flipCard(back) {
    if (turning) return;
    turning = true;
    const cardView = $("main"), sign = back ? 1 : -1;
    const animate = !reduceMotion.matches && typeof cardView.animate === "function";
    const pose = (deg) => "perspective(1250px) rotateY(" + deg * sign + "deg)";
    try {
      if (animate)
        await cardView.animate(
          [{ transform: pose(0) }, { transform: pose(90) }],
          { duration: 260, easing: "ease-in" }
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
          { duration: 280, easing: "ease-out" }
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

  // src/sky/period.js
  function period(hour = (/* @__PURE__ */ new Date()).getHours()) {
    return hour < 6 || hour >= 19 ? "Night" : hour < 8 ? "Sunrise" : hour < 17 ? "Daylight" : "Sunset";
  }

  // src/explore/styles.js
  var styleInputs = [
    ...document.querySelectorAll("#stylePanel input,#stylePanel select")
  ];
  function styleCard() {
    const main = $("main"), sample = $("#sample");
    const color = [
      ["#6343cc", "#bdaaff"],
      ["#005da9", "#7dccff"],
      ["#087053", "#73e6bc"],
      ["#a22f67", "#ffabce"]
    ][$("#accentPick").selectedIndex][+document.body.classList.contains("dark")];
    const font = [
      '"Segoe UI", Arial, sans-serif',
      "Georgia, serif",
      "Consolas, monospace"
    ][$("#fontPick").selectedIndex];
    const radius = $("#radius").value + "px", edge = $("#edge").value + "px", blur = +$("#shade").value;
    const shadow = blur ? "0 " + Math.round(blur * 0.37) + "px " + blur + "px #25125921, 0 2px 5px #25125909" : "none";
    main.style.setProperty("--accent", color);
    main.style.setProperty("--edge", edge);
    main.style.borderRadius = radius;
    main.style.boxShadow = shadow;
    $("h1").style.fontFamily = font;
    $("h1").style.overflowWrap = "anywhere";
    sample.style.cssText = "border:" + edge + " solid var(--accent);border-radius:" + radius + ";box-shadow:" + shadow + ";font-family:" + font;
    $("#cssOut").textContent = "main {\n  --accent: " + color + ";\n  border: " + edge + " solid var(--accent);\n  border-radius: " + radius + ";\n  box-shadow: " + shadow + ";\n}\nh1 { font-family: " + font + "; }";
  }
  styleInputs.forEach((el) => el.oninput = styleCard);
  $("#resetStyle").onclick = () => {
    styleInputs.forEach((el) => {
      if (el.tagName === "SELECT") el.selectedIndex = 0;
      else el.value = el.defaultValue;
    });
    styleCard();
  };

  // src/sky/studio.js
  var weather = "Automatic";
  try {
    weather = localStorage.getItem("sky-weather") || weather;
  } catch {
  }
  var choice;
  try {
    choice = localStorage.getItem("premitha-theme");
  } catch {
  }
  function paint() {
    document.body.classList.toggle(
      "dark",
      choice ? choice === "dark" : period() === "Night"
    );
  }
  var studio = $("#heading").closest("dialog");
  var palette = $("#palette");
  var landscape = $(".land");
  var palettes = [
    ["#9986ee", "#ffcfb4", "#ad89cd", "#7963b3", "#504286", "#302356"],
    ["#54b8be", "#ffefb6", "#87b9ae", "#398991", "#23616b", "#123c49"],
    ["#ea839b", "#ffdf97", "#ed9580", "#c55c63", "#843e59", "#472748"],
    ["#101237", "#9470c9", "#7459a4", "#4f458a", "#353066", "#191734"]
  ];
  var seed = 1;
  var custom = false;
  var pattern = $("#pattern");
  var charts = [
    [
      [204, 20],
      [245, 15],
      [230, 39],
      [224, 42],
      [218, 45],
      [201, 65],
      [247, 63]
    ],
    [
      [199, 20],
      [215, 23],
      [225, 34],
      [239, 39],
      [247, 57],
      [267, 52],
      [266, 33]
    ],
    [
      [199, 27],
      [214, 54],
      [226, 24],
      [244, 42],
      [257, 13]
    ],
    [
      [211, 17],
      [225, 28],
      [240, 21],
      [258, 49],
      [242, 58]
    ]
  ];
  var lines = [
    "M204 20L218 45 224 42 230 39 245 15M218 45L201 65M230 39L247 63",
    "M199 20L215 23 225 34 239 39 247 57 267 52 266 33 239 39",
    "M199 27L214 54 226 24 244 42 257 13",
    "M211 17L225 28 240 21 258 49 242 58 225 28 211 17 240 21"
  ];
  palettes.push([
    "#041a46",
    "#329c98",
    "#356088",
    "#243a67",
    "#182854",
    "#0b1531"
  ]);
  var nightColors = [
    ["#0d1038", "#8861bf", "#6753a2", "#493985", "#332867", "#191637"],
    ["#021b38", "#288988", "#216073", "#15485f", "#12354a", "#071c31"],
    ["#211436", "#bf6283", "#854373", "#5e305e", "#41244e", "#24162e"],
    ["#030620", "#414894", "#373779", "#29295e", "#1e1c49", "#100e2b"]
  ];
  nightColors.push(palettes[4]);
  function render() {
    const dark = document.body.classList.contains("dark");
    const n = pattern.selectedIndex;
    $("#explore").textContent = "\u2727 " + pattern.value + " \u203A";
    $("#explore").setAttribute(
      "aria-label",
      pattern.value + " \xB7 Show next star pattern"
    );
    $("#status").textContent = "1920 \xD7 1080 PNG \xB7 Choosing a star pattern switches to night.";
    let state = seed;
    const random = () => (state = state * 16807 % 2147483647) / 2147483647;
    const phase = choice ? dark ? "Night" : "Daylight" : period();
    const colors = (dark ? nightColors : palettes)[palette.selectedIndex].slice();
    if (!custom && phase === "Sunrise") colors.splice(0, 2, "#837eda", "#ffde9e");
    if (!custom && phase === "Sunset") colors.splice(0, 2, "#9e599c", "#ff9969");
    const sunY = phase === "Daylight" ? 38 : 65;
    const ridge = (y, amplitude, step) => {
      let d = "M0 " + y;
      for (let x = step; x < 454 + step; x += step)
        d += " L" + x + " " + (y - amplitude * random() + 18 * Math.sin(Math.PI * x / 454)).toFixed(
          1
        );
      return d + " V200 H0Z";
    };
    const moon = 303 + random() * 22;
    let stars = "";
    for (let i = 0; i < 85; i++)
      stars += '<circle cx="' + random() * 454 + '" cy="' + (random() * 130 - 55) + '" r="' + (0.25 + random() * 0.7) + '" fill="white" opacity=".75"/>';
    landscape.innerHTML = `
 <defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stop-color="${colors[0]}"/><stop offset=".84" stop-color="${colors[1]}"/></linearGradient>
 <path id="pine" d="M0 0l-5 15h2l-5 10h3l-6 12H11L5 25H8L3 15H5Z"/>
 </defs>
 <path fill="url(#sky)" d="M0 -56H454V140H0Z"/>

 ${palette.selectedIndex === 4 ? '<defs><linearGradient id="ribbon" x2="0" y2="1"><stop stop-color="#a787ff" stop-opacity="0"/><stop offset=".7" stop-color="#55ffda" stop-opacity=".65"/><stop offset="1" stop-color="#caff94" stop-opacity="0"/></linearGradient></defs><path fill="url(#ribbon)" d="M0 -55H454V6Q360 -20 265 44T100 42T0 87Z"/><path fill="url(#ribbon)" opacity=".75" d="M0 -49H454V52Q395 16 305 65T116 67T0 100Z"/>' : ""}
 ${dark ? `
 ${stars}
 <path d="${lines[n]}" fill="none" stroke="#badaff" stroke-width="1.1" opacity=".8"/>
 ${charts[n].map(([x, y]) => '<g class="spark" transform="translate(' + x + " " + y + ')"><circle r="5" fill="#d7edff" opacity=".17"/><path fill="white" d="M0 -5Q0 0 4 0Q0 0 0 5Q0 0 -4 0Q0 0 0 -5"/><circle r="1.6" fill="white"/></g>').join("")}
 <g transform="translate(${moon} 37)" fill="#fff6d6">
 <circle r="43" opacity=".06"/><circle r="33" opacity=".08"/>
 <path class="crescent" d="M-5 -24A25 25 0 1 0 24 7A23 23 0 0 1 -5 -24Z"/>
 </g>` : `
 <g fill="#fff1bd"><circle cx="${moon}" cy="${sunY}" r="56" opacity=".15"/><circle cx="${moon}" cy="${sunY}" r="41" opacity=".25"/><circle class="sun" cx="${moon}" cy="${sunY}" r="28"/></g>
 <g class="birds" fill="none" stroke="#483459" stroke-width="1.9" stroke-linecap="round"><path d="M202 34q6 -1 11 5q3 -7 10 -8M228 23q5 0 8 4q3 -5 8 -5M239 47q4 -1 8 3q2 -5 7 -6"/></g>`}
 <path fill="${colors[2]}"/ d="${ridge(90, 47, 34)}"/>
 <path fill="${colors[3]}" d="${ridge(106, 39, 46)}"/>
 <path fill="${colors[4]}" d="${ridge(122, 30, 57)}"/>
 <g fill="${colors[5]}"><path d="M0 110Q150 135 222 166Q380 128 454 109V201H0"/><g id="trees"></g></g>`;
    for (let i = 0; i < 52; i++) {
      const tree = document.createElementNS("http://www.w3.org/2000/svg", "use");
      const x = i * 9, scale = 0.45 + random() * 0.9;
      tree.setAttribute("href", "#pine");
      tree.setAttribute(
        "transform",
        "translate(" + x + " " + (119 + Math.min(x, 454 - x) * 0.25 - 36 * scale) + ") scale(" + scale + ")"
      );
      document.querySelector("#trees").append(tree);
    }
    const copy = landscape.cloneNode(true);
    copy.setAttribute("viewBox", "0 -55 454 255.375");
    copy.innerHTML = copy.innerHTML.replaceAll("sky", "previewSky").replaceAll("ribbon", "previewRibbon").replaceAll("pine", "previewPine").replace('id="trees"', "");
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
        type: "image/svg+xml"
      })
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
      $("#status").textContent = "Download requested \xB7 1920 \xD7 1080 PNG";
    } catch {
      $("#status").textContent = "Could not export the image. Please try again in Chrome.";
    } finally {
      URL.revokeObjectURL(url);
    }
  };
  var toggle = document.querySelector("#theme");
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
    } catch {
    }
  };
  $("#explore").onclick = () => {
    pattern.selectedIndex = (pattern.selectedIndex + 1) % charts.length;
    render();
  };
  pattern.onchange = () => {
    if (!document.body.classList.contains("dark")) toggle.click();
    else render();
  };
  var favorite;
  try {
    favorite = JSON.parse(localStorage.getItem("premitha-scene"));
  } catch {
  }
  $("#restore").disabled = !favorite;
  $("#favorite").onclick = () => {
    favorite = {
      seed,
      palette: palette.selectedIndex,
      pattern: pattern.selectedIndex,
      theme: document.body.classList.contains("dark") ? "dark" : "light"
    };
    $("#restore").disabled = false;
    try {
      localStorage.setItem("premitha-scene", JSON.stringify(favorite));
      $("#status").textContent = "\u2665 Favorite saved in this browser. Remember again to replace it.";
    } catch {
      $("#status").textContent = "Favorite saved until you close or reload the page.";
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
    } catch {
    }
    $("#status").textContent = "Favorite restored.";
  };
  function decorateSky(phase) {
    const night = phase === "Night", now = /* @__PURE__ */ new Date();
    const condition = weather === "Automatic" ? night ? "Clear" : "Clouds" : weather;
    let art = "";
    if (condition !== "Clear") {
      art += '<g class="clouds" fill="' + (night ? "#a6a9eb" : "#ffffff") + '" opacity="' + (night ? 0.21 : 0.47) + '">';
      for (const [x, y, k] of [
        [-20, 39, 1],
        [87, 64, 0.72],
        [352, 14, 0.54],
        [154, 11, 0.38]
      ]) {
        art += '<path transform="translate(' + x + " " + y + ") scale(" + k + ')" d="M0 0Q5 -10 19 -9C28 -36 59 -26 63 -12Q87 -14 94 0Z"/>';
      }
      art += "</g>";
    }
    if (night && condition !== "Rain")
      art += '<g class="meteor"><path d="M385 1L346 20" stroke="#fff" stroke-width="1.2"/><circle cx="346" cy="20" r="1.8" fill="white"/></g>';
    landscape.querySelector("defs + path").insertAdjacentHTML("afterend", art);
    if (condition === "Rain") {
      let drops = "";
      for (let x = 0; x < 480; x += 14) {
        for (let y = -24; y < 166; y += 24)
          drops += "M" + (x - y / 4) + " " + (y + x * 13 % 23) + "l-1.6 6.4";
      }
      landscape.insertAdjacentHTML(
        "beforeend",
        '<path class="rain" fill="none" stroke="#e7f5ff" opacity=".45" d="' + drops + '"/>'
      );
    }
    const preview = landscape.cloneNode(true);
    preview.innerHTML = preview.innerHTML.replaceAll("sky", "sampleSky").replaceAll("pine", "samplePine").replaceAll("ribbon", "sampleRibbon").replace('id="trees"', "");
    $("#skySample").replaceChildren(preview);
    $("#skyMode").value = choice || "auto";
    $("#weather").value = weather;
    $("#timeText").textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + " \xB7 " + phase + " \xB7 " + condition;
  }
  $("#skyMode").onchange = (e) => {
    choice = e.target.value === "auto" ? null : e.target.value;
    custom = false;
    try {
      if (choice) localStorage.setItem("premitha-theme", choice);
      else localStorage.removeItem("premitha-theme");
    } catch {
    }
    refresh();
  };
  $("#weather").onchange = (e) => {
    weather = e.target.value;
    try {
      localStorage.setItem("sky-weather", weather);
    } catch {
    }
    render();
  };
  var lastMinute = Math.floor(Date.now() / 6e4);
  function updateTime() {
    const minute = Math.floor(Date.now() / 6e4);
    if (minute !== lastMinute) {
      lastMinute = minute;
      refresh();
    }
  }
  setInterval(updateTime, 1e4);
  document.addEventListener("visibilitychange", updateTime);
  function reward() {
    $("#quiz").close();
    choice = "dark";
    custom = true;
    palette.selectedIndex = 4;
    refresh();
    try {
      localStorage.setItem("premitha-theme", choice);
    } catch {
    }
    studio.showModal();
    $("#status").textContent = "Aurora unlocked! Save your wallpaper or try another skyline.";
  }
  function setAuroraUnlocked(unlocked) {
    palette.options[4].disabled = !unlocked;
  }
  function hasAuroraFavorite() {
    return favorite?.palette === 4;
  }

  // src/shared/storage.js
  function load(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  }
  function save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  // src/quiz/questions.js
  function q(prompt, code, options, correct, why) {
    return { prompt, code, options, correct, why };
  }
  var questions = [
    [
      q(
        "Which element makes this text a link to the trail map?",
        "\u2026 Trail map \u2026",
        [
          "<button>Trail map</button>",
          '<a href="map.html">Trail map</a>',
          "<span>Trail map</span>"
        ],
        1,
        "An anchor with an href creates a link to the specified destination."
      ),
      q(
        "Which attribute provides a text alternative for this photo?",
        '<img src="peak.jpg" \u2026>',
        ['alt="Snow on a mountain peak"', 'title="Mountain"', 'id="peak"'],
        0,
        "The alt attribute describes the image for people who cannot see it."
      ),
      q(
        "What should replace the blank to connect this label to its input?",
        '<label for="\u2026">Trail name</label>\n<input id="route" name="trail">',
        ["trail", "name", "route"],
        2,
        "The label\u2019s for value must match the input\u2019s id. Clicking the label then focuses the input."
      ),
      q(
        "Which button type lets a click handler preview the form without submitting or resetting it?",
        '<form>\n  <button type="\u2026">Preview</button>\n</form>',
        ["submit", "button", "reset"],
        1,
        "The button type has no default form action. A click handler can open a preview without submitting or clearing the form."
      )
    ],
    [
      q(
        "Which selector styles every element with the class peak?",
        '<div class="peak">Summit</div>',
        ["#peak", "peak", ".peak"],
        2,
        "A dot selects a class. A hash selects an ID, and a bare name selects an element type."
      ),
      q(
        "How much horizontal space separates adjacent trail badges?",
        ".badges {\n  display: flex;\n  gap: 8px 16px;\n}\n/* Single row, no margins */",
        ["8px", "16px", "24px"],
        1,
        "The first gap value sets the row gap. The second sets the column gap between badges in the row."
      ),
      q(
        "What is the card\u2019s total width, including padding and borders?",
        ".card {\n  box-sizing: border-box;\n  width: 280px;\n  padding: 12px;\n  border: 2px solid;\n}",
        ["280px", "304px", "308px"],
        0,
        "With border-box, the declared width already includes the padding and borders."
      ),
      q(
        "At a viewport width of 480px, what is the title\u2019s font size?",
        ".title { font-size: 24px; }\n@media (max-width: 480px) {\n  .title { font-size: 18px; }\n}",
        ["24px", "18px", "16px"],
        1,
        "The maximum width is inclusive. At 480px both rules apply and the later declaration wins."
      )
    ],
    [
      q(
        "Which peaks remain after filtering?",
        "const peaks = [900, 1200, 1800];\npeaks.filter(h => h > 1200)",
        ["[1200, 1800]", "[1800]", "[900]"],
        1,
        "The strict greater-than comparison excludes 1200. Only 1800 is higher."
      ),
      q(
        "What does map return?",
        "const trail = [2, 4, 6];\ntrail.map(km => km / 2)",
        ["[1, 2, 3]", "[2, 4, 6]", "6"],
        0,
        "Map creates a new array with each distance divided by two."
      ),
      q(
        "How many unique stars remain?",
        "const stars = ['A','B','A','C'];\nnew Set(stars).size",
        ["2", "4", "3"],
        2,
        "A Set stores each distinct value once, leaving A, B and C."
      ),
      q(
        "What order appears in the console?",
        "console.log('Dawn');\nPromise.resolve().then(() =>\n  console.log('Noon'));\nconsole.log('Dusk');",
        ["Dawn, Noon, Dusk", "Dawn, Dusk, Noon", "Noon, Dawn, Dusk"],
        1,
        "The promise callback runs as a microtask after both synchronous logs."
      )
    ]
  ];
  var names = ["HTML", "CSS", "JavaScript"];

  // src/quiz/state.js
  var routes = questions.map((group) => group.slice());
  var keys = {
    round: "summit-web-timed-v1",
    best: "summit-web-best",
    order: "summit-web-order"
  };
  var emptyRound = () => ({ answers: {}, deadlines: {} });
  var saved = load(keys.round, null);
  var best = Number(load(keys.best, 0)) || 0;
  var round = saved?.answers && saved?.deadlines ? saved : emptyRound();
  var solved = new Set(Object.keys(round.answers).map(Number));
  function persist() {
    save(keys.round, round);
  }
  function correctAt(i) {
    return round.answers[i] === routes[Math.floor(i / 4)][i % 4].correct;
  }
  function score() {
    return [...solved].filter(correctAt).length * 10;
  }
  var original = questions;
  var order = original.map(
    (group) => group.map((_, id) => ({ id, answers: [0, 1, 2] }))
  );
  function applyOrder() {
    order.forEach((group, skill) => {
      routes[skill] = group.map(({ id, answers }) => {
        const src = original[skill][id];
        return {
          ...src,
          options: answers.map((i) => src.options[i]),
          correct: answers.indexOf(src.correct)
        };
      });
    });
  }
  function isPermutation(values, size) {
    return Array.isArray(values) && values.length === size && new Set(values).size === size && values.every((v) => Number.isInteger(v) && v >= 0 && v < size);
  }
  function validOrder(groups) {
    return Array.isArray(groups) && groups.length === questions.length && groups.every(
      (group, i) => Array.isArray(group) && isPermutation(
        group.map((item) => item?.id),
        questions[i].length
      ) && group.every(
        (item) => isPermutation(item.answers, questions[i][item.id].options.length)
      )
    );
  }
  var prior = load(keys.order, null);
  if (validOrder(prior)) {
    order = prior;
    applyOrder();
  }
  function shuffle(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    if (copy.every((v, i) => v === items[i])) copy.push(copy.shift());
    return copy;
  }
  function shuffleRound() {
    order = order.map(
      (group) => shuffle(group).map((p) => ({ id: p.id, answers: shuffle(p.answers) }))
    );
    applyOrder();
    save(keys.order, order);
  }
  function updateBest() {
    const total = score();
    if (total > best) {
      best = total;
      save(keys.best, best);
    }
  }
  function resetRound() {
    solved.clear();
    round = emptyRound();
    persist();
    shuffleRound();
  }
  function recordAnswer(i, answer) {
    if (solved.has(i)) return false;
    round.answers[i] = answer;
    delete round.deadlines[i];
    solved.add(i);
    persist();
    updateBest();
    return true;
  }

  // src/quiz/trail.js
  var badges = [...document.querySelectorAll("li button")];
  var earned = solved.size === 12 || hasAuroraFavorite();
  try {
    earned || (earned = localStorage.getItem("aurora-earned") === "yes");
  } catch {
  }
  function updateTrail() {
    const total = score();
    updateBest();
    document.querySelectorAll(".score").forEach((el) => el.textContent = "Score " + total + "/120");
    document.querySelectorAll(".best").forEach((el) => el.textContent = "Best " + best);
    const points = $("#points");
    points.replaceChildren();
    for (let i = 0; i < 12; i++) {
      const dot = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "circle"
      );
      dot.setAttribute("cx", 7 + 101 * Math.floor(i / 4) + 24 * (i % 4));
      dot.setAttribute("cy", 37 - 10 * (i % 4));
      dot.setAttribute("r", i % 4 === 3 ? 6 : 4.5);
      dot.setAttribute(
        "fill",
        solved.has(i) ? correctAt(i) ? "var(--accent)" : "#ec9369" : "var(--card)"
      );
      dot.setAttribute(
        "stroke",
        solved.has(i) ? "var(--accent)" : "var(--muted)"
      );
      points.append(dot);
    }
    badges.forEach((b, i) => {
      const count = routes[i].filter((_, j) => solved.has(i * 4 + j)).length;
      b.classList.toggle("solved", count === 4);
      b.setAttribute("aria-label", names[i] + ", " + count + " of 4 completed");
    });
    const done = solved.size === 12;
    $("#progress").textContent = done ? "All three summits reached!" : solved.size ? "Summit trail \xB7 " + solved.size + " / 12 completed" : "Pick a skill to start the summit trail";
    $("#goal").hidden = done;
    $("#goal").style.display = done ? "none" : "flex";
    $("#reward").hidden = !done;
    $("#showReport").hidden = !done;
    $("#again").hidden = !done;
    if (done) {
      earned = true;
      try {
        localStorage.setItem("aurora-earned", "yes");
      } catch {
      }
    }
    setAuroraUnlocked(earned);
    if (earned)
      $("#goal").textContent = "Aurora unlocked \xB7 Reach all three summits again";
  }

  // src/quiz/effects.js
  function starBurst() {
    for (let i = 0; i < 16; i++) {
      const star = document.createElement("span");
      star.className = "burst";
      star.setAttribute("aria-hidden", "true");
      star.textContent = "\u2726";
      $("#medal").append(star);
      const angle = i * Math.PI / 8, r = i % 2 ? 74 : 100;
      const shift = "translate(" + Math.cos(angle) * r + "px," + (Math.sin(angle) * r * 0.7 - 16) + "px)";
      star.animate(
        [
          { transform: "translate(-8px,-18px) scale(.2)", opacity: 0 },
          { opacity: 1, offset: 0.35 },
          { transform: shift + " rotate(110deg)", opacity: 0 }
        ],
        { duration: 1150, delay: i * 25, fill: "both", easing: "ease-out" }
      ).onfinish = () => star.remove();
    }
  }
  function clearConfetti() {
    document.querySelectorAll(".burst").forEach((piece) => piece.remove());
    document.querySelectorAll(".confetti").forEach((piece) => piece.remove());
  }
  function animateCompletion(final) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    $("#medal svg").animate(
      [
        { transform: "scale(.5) rotate(-12deg)" },
        { transform: "scale(1.14)" },
        { transform: "scale(1)" }
      ],
      { duration: 620, easing: "ease-out" }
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
        "#689fff"
      ][i % 5];
      piece.style.left = Math.random() * 100 + "vw";
      $("#quiz").append(piece);
      const drift = Math.random() * 150 - 75;
      piece.animate(
        [
          { transform: "translateY(-20px)" },
          {
            transform: "translate(" + drift + "px,105vh) rotate(" + (360 + Math.random() * 720) + "deg)"
          }
        ],
        {
          duration: 1700 + Math.random() * 1400,
          delay: Math.random() * 650,
          fill: "both"
        }
      ).onfinish = () => piece.remove();
    }
  }
  $("#quiz").addEventListener("close", () => {
    if (!$("#quiz").open) clearConfetti();
  });

  // src/quiz/timer.js
  var QUESTION_MS = 3e4;
  function secondsLeft(deadline, now = Date.now()) {
    return Math.max(0, Math.ceil((deadline - now) / 1e3));
  }
  function createTicker(callback) {
    let interval;
    return {
      start() {
        if (interval === void 0) interval = setInterval(callback, 200);
      },
      stop() {
        clearInterval(interval);
        interval = void 0;
      }
    };
  }

  // src/quiz/practice.js
  var practice = $("#practice");
  var practiceTimer;
  practice.addEventListener("close", () => clearInterval(practiceTimer));
  $("#exitPractice").onclick = $("#endPractice").onclick = () => practice.close();
  function startPractice(ids) {
    if (!ids.length) return;
    let position = 0, hits = 0;
    const next = $("#continue"), clock = $("#practiceClock"), choices = $("#choices");
    practice.showModal();
    function draw() {
      clearInterval(practiceTimer);
      const id = ids[position], skill = Math.floor(id / 4), q2 = routes[skill][id % 4];
      $("#practiceTitle").textContent = "Practice \xB7 " + (position + 1) + " / " + ids.length;
      $("#practiceSkill").textContent = names[skill] + " \xB7 " + (round.answers[id] === -1 ? "Timed out" : "Wrong");
      $("#practicePrompt").textContent = q2.prompt;
      $("#practiceCode").hidden = false;
      $("#practiceCode").textContent = q2.code;
      $("#practiceFeedback").textContent = "";
      next.hidden = true;
      let locked = false;
      const deadline = Date.now() + QUESTION_MS;
      function finish(pick) {
        if (locked || !practice.open) return;
        locked = true;
        clearInterval(practiceTimer);
        if (Date.now() >= deadline) pick = -1;
        const right = pick === q2.correct;
        if (right) hits++;
        [...choices.children].forEach((button, i) => {
          button.disabled = true;
          if (i === q2.correct) {
            button.className = "hit";
            button.textContent += " \u2713";
          } else if (i === pick) {
            button.className = "miss";
            button.textContent += " \xD7";
          }
        });
        clock.textContent = pick === -1 ? "0s" : "Locked";
        $("#practiceFeedback").textContent = (right ? "Correct! " : pick === -1 ? "Time\u2019s up. " : "Incorrect. ") + (!right ? "Answer: " + q2.options[q2.correct] + ". " : "") + q2.why;
        next.hidden = false;
        next.textContent = position + 1 === ids.length ? "Finish practice" : "Next missed question";
        next.onclick = () => {
          position++;
          if (position < ids.length) draw();
          else summary();
        };
        next.focus();
      }
      choices.replaceChildren(
        ...q2.options.map((option, i) => {
          const b = document.createElement("button");
          b.textContent = option;
          b.onclick = () => finish(i);
          return b;
        })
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
      $("#practiceSkill").textContent = hits + " / " + ids.length + " correct in practice";
      clock.textContent = "";
      clock.classList.remove("urgent");
      $("#practicePrompt").textContent = "Original score " + score() + "/120 \xB7 Personal best " + best + "/120";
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

  // src/quiz/results.js
  function showResults() {
    if (solved.size !== 12) return;
    const modal = $("#quiz");
    modal.classList.add("finished", "results");
    modal.classList.remove("reviewing");
    $("#topic").textContent = "Final results";
    $("#result").textContent = score() + " / 120 \xB7 Aurora unlocked!";
    $("#report").hidden = $("#replay").hidden = false;
    $("#reviewPanel").hidden = $("#leave").hidden = true;
    const body = $("#summaryCard tbody"), foot = $("#summaryCard tfoot");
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
        expired
      ])
        row.insertCell().textContent = v;
    }
    names.forEach(
      (name, i) => addRow(
        body,
        name,
        [0, 1, 2, 3].map((n) => i * 4 + n)
      )
    );
    addRow(foot, "Total", [...solved]);
    $("#recordLine").textContent = "Personal best \xB7 " + best + " / 120";
    if (!modal.open) modal.showModal();
    $("#reviewAll").focus({ preventScroll: true });
    modal.scrollTop = 0;
  }
  $("#showReport").onclick = $("#returnResults").onclick = $("#backBottom").onclick = showResults;
  $("#prize").onclick = reward;
  $("#reviewAll").onclick = () => {
    clearConfetti();
    $("#quiz").classList.add("reviewing");
    $("#topic").textContent = "Answer review";
    $("#reviewPanel").hidden = false;
    const missed = routes.flat().map((_, i) => i).filter((i) => !correctAt(i));
    document.querySelectorAll(".retry").forEach((b) => {
      b.hidden = !missed.length;
      b.textContent = "Retry " + missed.length + " missed question" + (missed.length === 1 ? "" : "s");
      b.onclick = () => startPractice(missed);
    });
    const list = $("#reviewList");
    list.replaceChildren();
    routes.forEach(
      (group, skill) => group.forEach((q2, j) => {
        const i = skill * 4 + j, pick = round.answers[i], correct = correctAt(i);
        const item = document.createElement("article");
        function line(tag, text) {
          const el = document.createElement(tag);
          el.textContent = text;
          item.append(el);
        }
        if (!correct) item.className = "incorrect";
        line(
          "strong",
          names[skill] + " \xB7 " + (j + 1) + "/4 \xB7 " + (correct ? "Correct \xB7 +10" : pick === -1 ? "Timed out \xB7 0" : "Wrong \xB7 0")
        );
        line("p", q2.prompt);
        line("pre", q2.code);
        line(
          "p",
          "Your answer: " + (pick === -1 ? "No answer" : q2.options[pick])
        );
        if (!correct) line("p", "Correct answer: " + q2.options[q2.correct]);
        line("p", q2.why);
        list.append(item);
      })
    );
    $("#returnResults").focus();
    $("#quiz").scrollTop = 0;
  };

  // src/quiz/controller.js
  var ticker = createTicker(tick);
  var current = -1;
  $("#leave").onclick = () => $("#quiz").close();
  function celebrate(skill, final) {
    const points = routes[skill].filter((_, j) => correctAt(skill * 4 + j)).length * 10;
    $("#result").textContent = final ? score() + " / 120 \xB7 Aurora unlocked!" : names[skill] + " \xB7 " + points + " / 40 points";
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
      b.textContent = j + 1 + (solved.has(id) ? correctAt(id) ? " \u2713" : " \xD7" : "");
    });
  }
  function showClock(i) {
    const left = secondsLeft(round.deadlines[i]);
    const clock = $("#clock");
    clock.textContent = solved.has(i) ? round.answers[i] === -1 ? "0s" : "Locked" : left + "s";
    clock.classList.toggle("urgent", !solved.has(i) && left <= 5);
  }
  function record(i, answer) {
    if (recordAnswer(i, answer)) updateTrail();
  }
  function review(index, fresh) {
    const skill = Math.floor(index / 4), puzzle = routes[skill][index % 4];
    const picked = round.answers[index], right = correctAt(index);
    const buttons = [...$("#answers").children];
    buttons.forEach((button, j) => {
      button.disabled = true;
      button.setAttribute("aria-pressed", j === picked);
      button.classList.toggle("hit", j === puzzle.correct);
      button.classList.toggle("miss", j === picked && !right);
    });
    markSteps(skill);
    showClock(index);
    $("#feedback").textContent = (right ? "Correct! +10. " : (picked === -1 ? "Time\u2019s up. " : "Incorrect. ") + "0 points. Answer: " + puzzle.options[puzzle.correct] + ". ") + puzzle.why;
    const remaining = [1, 2, 3].map((n) => skill * 4 + (index + n) % 4).find((i) => !solved.has(i));
    const final = solved.size === 12;
    let next = remaining;
    if (next === void 0 && !final) {
      next = (skill * 4 + 4) % 12;
      while (solved.has(next)) next = (next + 1) % 12;
    }
    const advance = $("#next");
    advance.hidden = false;
    advance.textContent = final ? "View results" : remaining === void 0 ? "Next puzzle \xB7 " + names[Math.floor(next / 4)] : "Next question";
    advance.onclick = final ? showResults : () => openPuzzle(next);
    if (!fresh) return;
    if (!right && !reduceMotion.matches) {
      (buttons[picked] || $("#feedback")).animate(
        [0, -5, 5, -4, 3, 0].map((x) => ({
          transform: "translateX(" + x + "px)"
        })),
        { duration: 340 }
      );
    }
    if (remaining === void 0) {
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
    var _a;
    current = index;
    $("#quiz").classList.remove("finished", "results", "reviewing");
    $("#report").hidden = true;
    $("#replay").hidden = $("#leave").hidden = $("#next").hidden = true;
    clearConfetti();
    const skill = Math.floor(index / 4), step = index % 4, puzzle = routes[skill][step];
    $("#topic").textContent = names[skill] + " \xB7 " + (step + 1) + " / 4";
    $("#steps").replaceChildren(
      ...routes[skill].map((_, j) => {
        const b = document.createElement("button");
        b.setAttribute("aria-current", j === step);
        b.onclick = () => openPuzzle(skill * 4 + j);
        return b;
      })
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
      })
    );
    if (!$("#quiz").open) $("#quiz").showModal();
    if (solved.has(index)) {
      review(index, false);
      $("#next").focus();
    } else {
      (_a = round.deadlines)[index] ?? (_a[index] = Date.now() + QUESTION_MS);
      persist();
      ticker.start();
      showClock(index);
      $("#answers button").focus();
      tick();
    }
    $("#quiz").scrollTop = 0;
  }
  badges.forEach(
    (button, index) => button.onclick = () => openPuzzle(
      index * 4 + Math.max(
        0,
        routes[index].findIndex((_, j) => !solved.has(index * 4 + j))
      )
    )
  );
  $("#dismiss").onclick = () => $("#quiz").close();

  // src/explore/panels.js
  function switchPanel(panel) {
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
  document.querySelectorAll("#lab nav button").forEach(
    (b) => b.onclick = () => switchPanel(b.getAttribute("aria-controls"))
  );
  $("#applyStyle").onclick = () => {
    expandLab(false);
    $("#labToggle").focus();
    $("main").scrollIntoView({ block: "start" });
  };

  // src/explore/terminal.js
  var responses = {
    about: "Premitha Chennupati \xB7 Software Engineer based in Bengaluru, India.",
    skills: "HTML for structure, CSS for layout and animation, and JavaScript for the quiz, timer and interactive scenery.",
    projects: "Summit Trail \u2014 12 timed coding questions with review and practice.\nMountain Studio \u2014 generate a landscape and export a full HD wallpaper.",
    contact: "Find me on LinkedIn or GitHub, or save my contact card.",
    help: "Commands: about, skills, projects, contact, score, sky, css, clear. Use \u2191 and \u2193 for history.",
    score: () => score() + " / 120 \xB7 Best " + best + " / 120 \xB7 " + solved.size + " of 12 completed"
  };
  var historyList = [];
  var historyPosition = 0;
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
    const row = document.createElement("div"), prompt = document.createElement("b");
    prompt.textContent = "\u203A " + cmd;
    const result = Object.hasOwn(responses, cmd) ? responses[cmd] : "Unknown command. Type help to see the list.";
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
        historyPosition + (e.key === "ArrowUp" ? -1 : 1)
      )
    );
    e.target.value = historyList[historyPosition] || "";
  };
  for (const cmd of ["about", "skills", "projects", "contact", "clear"]) {
    const b = document.createElement("button");
    b.textContent = cmd;
    b.onclick = () => executeCommand(cmd);
    $("#commands").append(b);
  }
})();
