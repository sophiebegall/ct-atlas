# CT Atlas, Part II

Control Theory Part II: stabilisation (Palladino) and optimal control with several states and models (Pignotti).
Static page, no build. Served at https://sophiebegall.github.io/ct-atlas/part2/ and linked from Part I.

| View | Content |
|---|---|
| Rabbit hole | `hole-data.js` (tree, hooks, links), `data.js` (rooms), `proof-data.js` (layered proofs) |
| Definitions | `cards-data.js`, decks in study order |
| Practice | `practice-data.js`: both January 2026 papers, the 22 Dec 2026 homework, examples |
| Method Arena | `battle-data.js` |
| Exam map | `exam-data.js`: the papers and the official question list |

- Write `\lt` instead of `<` in formulas; HTML reads `<` before a letter as a tag.
- Check after every edit: `node part2/tests/check.js` (needs Playwright). It checks links, every formula and every view at desktop and phone width.
- KaTeX is shared with Part I (`../vendor/katex`).
- Worked answers are AI-written study material, not official solutions.
