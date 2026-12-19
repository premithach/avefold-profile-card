# AveFold profile card

Open **index.html** in a browser. Keep the folder together so styles, the compiled script and the public résumé load correctly. No server or package installation is required to view the checked-in version.

## Project layout

| Path | Responsibility |
| --- | --- |
| index.html | Profile markup, navigation and accessible dialogs |
| src/main.js | Application entry point |
| src/profile/ | Card flip and contact download |
| src/sky/ | Local time, theme, procedural scenery and wallpaper studio |
| src/explore/ | Developer terminal, panels and CSS controls |
| src/quiz/ | Question bank, round state, timer, results, practice and effects |
| src/shared/ | DOM and browser storage helpers |
| src/styles/ | Styles grouped by feature, imported through main.css |
| assets/ | Public résumé and generated browser bundle |
| tests/ | Node tests for quiz behavior and sky changes |

## Development

Use Node.js 22 or newer and npm. From the project root, run

    npm ci
    npm test
    npm run build

Edit source files under src. Run npm run build after JavaScript changes and commit the regenerated assets/app.js alongside its source. The bundle lets the page run from a local file without a module server. HTML and CSS changes are read directly. Use npm run format to apply Prettier.

## How the quiz works

Each of the three skills has four questions with three options. The order is saved separately so reloading a shuffled round restores the answer mapping. Each question has a 30-second deadline. A correct answer earns 10 points. A timeout records -1. Only the first answer counts. Practice reads the original round and tracks its own results independently.

## Deployment

For GitHub Pages, serve the repository root with the compiled bundle committed. For Vercel, choose a static project with the project root as the output directory. The site uses relative paths for deployment under a repository subpath. Keep the public PDF at assets/resume.pdf or update its link in index.html.

Before publishing, verify the profile links and public résumé, then check the flip, theme, wallpaper export, quiz review and practice on a narrow screen.
