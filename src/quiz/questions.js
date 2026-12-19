function q(prompt, code, options, correct, why) {
  return { prompt, code, options, correct, why };
}
export const questions = [
  [
    q(
      "Which element makes this text a link to the trail map?",
      "… Trail map …",
      [
        "<button>Trail map</button>",
        '<a href="map.html">Trail map</a>',
        "<span>Trail map</span>",
      ],
      1,
      "An anchor with an href creates a link to the specified destination.",
    ),
    q(
      "Which attribute provides a text alternative for this photo?",
      '<img src="peak.jpg" …>',
      ['alt="Snow on a mountain peak"', 'title="Mountain"', 'id="peak"'],
      0,
      "The alt attribute describes the image for people who cannot see it.",
    ),
    q(
      "What should replace the blank to connect this label to its input?",
      '<label for="…">Trail name</label>\n<input id="route" name="trail">',
      ["trail", "name", "route"],
      2,
      "The label’s for value must match the input’s id. Clicking the label then focuses the input.",
    ),
    q(
      "Which button type lets a click handler preview the form without submitting or resetting it?",
      '<form>\n  <button type="…">Preview</button>\n</form>',
      ["submit", "button", "reset"],
      1,
      "The button type has no default form action. A click handler can open a preview without submitting or clearing the form.",
    ),
  ],
  [
    q(
      "Which selector styles every element with the class peak?",
      '<div class="peak">Summit</div>',
      ["#peak", "peak", ".peak"],
      2,
      "A dot selects a class. A hash selects an ID, and a bare name selects an element type.",
    ),
    q(
      "How much horizontal space separates adjacent trail badges?",
      ".badges {\n  display: flex;\n  gap: 8px 16px;\n}\n/* Single row, no margins */",
      ["8px", "16px", "24px"],
      1,
      "The first gap value sets the row gap. The second sets the column gap between badges in the row.",
    ),
    q(
      "What is the card’s total width, including padding and borders?",
      ".card {\n  box-sizing: border-box;\n  width: 280px;\n  padding: 12px;\n  border: 2px solid;\n}",
      ["280px", "304px", "308px"],
      0,
      "With border-box, the declared width already includes the padding and borders.",
    ),
    q(
      "At a viewport width of 480px, what is the title’s font size?",
      ".title { font-size: 24px; }\n@media (max-width: 480px) {\n  .title { font-size: 18px; }\n}",
      ["24px", "18px", "16px"],
      1,
      "The maximum width is inclusive. At 480px both rules apply and the later declaration wins.",
    ),
  ],
  [
    q(
      "Which peaks remain after filtering?",
      "const peaks = [900, 1200, 1800];\npeaks.filter(h => h > 1200)",
      ["[1200, 1800]", "[1800]", "[900]"],
      1,
      "The strict greater-than comparison excludes 1200. Only 1800 is higher.",
    ),
    q(
      "What does map return?",
      "const trail = [2, 4, 6];\ntrail.map(km => km / 2)",
      ["[1, 2, 3]", "[2, 4, 6]", "6"],
      0,
      "Map creates a new array with each distance divided by two.",
    ),
    q(
      "How many unique stars remain?",
      "const stars = ['A','B','A','C'];\nnew Set(stars).size",
      ["2", "4", "3"],
      2,
      "A Set stores each distinct value once, leaving A, B and C.",
    ),
    q(
      "What order appears in the console?",
      "console.log('Dawn');\nPromise.resolve().then(() =>\n  console.log('Noon'));\nconsole.log('Dusk');",
      ["Dawn, Noon, Dusk", "Dawn, Dusk, Noon", "Noon, Dawn, Dusk"],
      1,
      "The promise callback runs as a microtask after both synchronous logs.",
    ),
  ],
];
export const names = ["HTML", "CSS", "JavaScript"];
