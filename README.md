# Riad Portfolio

Open `index.html` in a browser to view the portfolio.

## Files

- `index.html`: page content and links to styles and scripts.
- `css/`: styles grouped by page feature. `base.css` and `theme.css` provide the foundational styles; the other files contain feature styles and later overrides.
- `js/intro-film.js`: introduction dialog and animation controls.
- `js/animated-borders.js`: animated section borders.
- `js/about-portrait.js`: portrait visibility animation.
- `js/*-bundle.js`: existing compiled components and their bundled dependencies, formatted for reading. These include the introduction, background, portfolio interactions, and contact banner. The original uncompiled React source is not present in this project.
- `assets/`: extracted images, fonts, and CV PDF. Numbered names keep each original asset distinct.

Stylesheets and scripts remain in their original order in `index.html` to preserve overrides and execution timing. Some bundled components include their own internal styles and data URLs; these stay inside their bundles.

To edit a feature, start with its matching CSS or JavaScript file. Small inline presentation attributes remain with the HTML elements they describe.
