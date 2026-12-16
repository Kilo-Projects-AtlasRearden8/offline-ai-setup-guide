# Running AI Fully Offline — Beginner Manual

A beginner-friendly manual for running AI locally with Ollama: setup, model selection, private drafting, and backups. No accounts, no credit card, no cloud required. Printable checklists included.

Published by **Asdale Dynamics, LLC** (Indiana, formed October 2026), founded by Dylan Asdale, a registered nurse turned AI author. Dylan writes *The Massive AI Manual* and runs dylanasdale.github.io, explaining AI "like a friend would": plain English, step by step, never condescending.

## What is inside

| Guide | What it covers | Where |
|-------|---------------|-------|
| 1. Ollama setup | Install Ollama on Windows, Mac, Linux; run your first model; confirm offline operation | `docs/ollama-setup.md`, `site/ollama-setup.html` |
| 2. Model selection | Choose models by size, RAM, and task; starter list with copy-paste commands | `docs/model-selection.md`, `site/model-selection.html` |
| 3. Private drafting | Write emails, letters, and drafts locally with prompt templates | `docs/private-drafting.md`, `site/private-drafting.html` |
| 4. Backups | Back up models and drafts to USB, restore on a new computer, test backups | `docs/backups.md`, `site/backups.html` |

Each guide is 3,000+ words and written for beginners who have never used a terminal.

## Usage

### Read the guides locally

Open the Markdown files in any text editor, or view the static HTML site:

```bash
# Open the HTML landing page in your default browser
open site/index.html        # macOS
start site/index.html       # Windows
xdg-open site/index.html    # Linux
```

Or simply double-click `site/index.html` in your file explorer.

### Run the automated tests

This project includes an offline test suite that verifies the guides, links, and README:

```bash
# Install dependencies (none required beyond Node.js)
npm install

# Run the test suite with Node.js built-in test runner
node --test
```

Expected output: all tests pass, for example:

```
ok   guide structure   3ms
ok   html links resolve   4ms
ok   readme usage section   2ms
...
```

### Read on the web

The manual is also published as a static HTML site. You can host `site/` anywhere static files are served (GitHub Pages, a local web server, or a USB drive):

```bash
# Serve the site locally with Python
python3 -m http.server --directory site 8000
# Then open http://localhost:8000 in your browser
```

No build step is required. The site contains only HTML and CSS.

## Who this is for

Beginners who want AI help without sending personal data to public chatbots: small-business owners, authors, nurses and healthcare workers, and anyone who wants private, offline AI with no accounts.

## Style

Plain English, warm, tested, local-first. No secrets, no API keys, no personal data in any file.

## Automated tests

The test suite (`test/guide.test.js`) runs with `node --test` and checks:

- `README.md` contains a Usage section with copy-paste commands
- `docs/` contains at least 3 Markdown guides
- each guide has at least 3,000 words
- `site/` contains an HTML page for each guide
- internal links in the HTML pages resolve to existing files
- `LICENSE` exists with the Asdale Dynamics, LLC copyright line

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.

## Credit

Written and published by Asdale Dynamics, LLC. Part of *The Massive AI Manual* series by Dylan Asdale. More at dylanasdale.github.io.
