# Contributing to uQfed

1. Fork the repository and create a branch from `main`.
2. Edit the rules in `uQfed.css`, then rebuild the compact file: `uv run python tools/build.py`.
   Commit both files; CI checks that they match.
3. Try the change on a PieFed site in both the dark and light version of a theme, and run
   `tools/smoke-test.js` in the browser console on the pages you touched.
4. Open a pull request describing what changed and why, with a screenshot if it changes how
   a page looks.
