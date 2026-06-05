---
description: Start the personal-website dev server (Next.js) and open it in the browser
allowed-tools: Bash
---

Start the local site for this repo and open it in the default browser.

The site runs on port **4891** — a fixed, uncommon port chosen so multiple local sites on this machine don't collide. All URLs below use 4891.

Do this:

1. Check whether a dev server is already serving on http://localhost:4891:
   `curl -s -o /dev/null -w "%{http_code}" http://localhost:4891` (a `200` means it's already up).
2. If it is NOT already up, start it in the background from the repo root:
   `cd "$CLAUDE_PROJECT_DIR" && (npm run dev -- --port 4891 >/tmp/personal-website-dev.log 2>&1 &)`
   then poll until it responds (up to ~25s): loop `curl -s -o /dev/null -w "%{http_code}" http://localhost:4891` until it prints `200`. If install is missing, run `npm install` first.
3. Open it in the browser: `open http://localhost:4891`.
4. Tell the user it's running at http://localhost:4891 and that logs are at `/tmp/personal-website-dev.log`. Do not block the terminal.

If port 4891 is taken by something else, report what's there rather than killing it.
