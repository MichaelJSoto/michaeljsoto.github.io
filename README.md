# Michael Soto ePortfolio

Source for my Computer Science Capstone (CS 499) ePortfolio at Southern New Hampshire University, published with GitHub Pages at https://michaeljsoto.github.io.

## Pages

| Page | Source file |
|---|---|
| Professional self-assessment (the home page) | `index.md` |
| Code review | `code-review.md` |
| Enhancement One: Software Design and Engineering | `enhancement-one.md` |
| Enhancement Two: Algorithms and Data Structures | `enhancement-two.md` |
| Enhancement Three: Databases | `enhancement-three.md` |
| Every file submitted with the final project | `files.md` |

## How the site is built

- GitHub Pages builds it with Jekyll. The layout (`_layouts/default.html`) and the stylesheet (`assets/css/style.scss`) are my own, with no theme.
- `_data/` holds the navigation, the before and after tables, and the lists of downloads and images.
- `_includes/excerpts/` holds code copied exactly from each project's repository at a fixed commit. Each excerpt links to the same lines on GitHub.
- `_includes/narratives/` holds each enhancement narrative as HTML, the same text as its Word copy in `downloads/`.
- The typeface, Source Sans 3, is served from `assets/fonts/` under the SIL Open Font License (`OFL.txt`).

## The projects

- [pirate-agent](https://github.com/MichaelJSoto/pirate-agent): the CS 370 pirate treasure-hunt agent, rebuilt as a tested Python package.
- [abcu-course-planner](https://github.com/MichaelJSoto/abcu-course-planner): the CS 300 course planner, rebuilt as a C++ library on a prerequisite graph.
- [grazioso-salvare-dashboard](https://github.com/MichaelJSoto/grazioso-salvare-dashboard): the CS 340 shelter dashboard, rebuilt on a locked-down MongoDB back end.
