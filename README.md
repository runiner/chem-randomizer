# pH Randomizer

Enter a pH and a nonnegative distance with up to three decimals. Generate draws three independent samples uniformly from all thousandths in the inclusive interval pH ± distance. Repeats are possible. Red marks values outside the usual aqueous pH range of 0–14. Tap any result to copy it.

## Publish on GitHub Pages

1. In `runiner/chem-randomizer`, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
2. Commit and push to `main`. Check **Actions → GitHub Pages** for the test and deployment results.
3. Open [pH Randomizer](https://runiner.github.io/chem-randomizer/).

Each push to `main` republishes `site/` after tests pass. Pull requests run tests only.

For local use, serve `site/` over HTTP on localhost. Run tests with `node --test` (Node.js 24+).
